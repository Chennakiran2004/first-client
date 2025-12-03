import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@contexts/LanguageContext";
import { authService, TokenResponse } from "../services/authService";
import {
  SignupContainer,
  SignupCard,
  Title,
  Subtitle,
  Form,
  FormGroup,
  Label,
  Input,
  Select,
  ErrorMessage,
  SubmitButton,
} from "./Signup.styles";

interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  preferredLanguage: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  preferredLanguage?: string;
}

const Signup: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setLanguage } = useLanguage();

  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    preferredLanguage: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>("");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = t("signup:usernameRequired");
    } else if (formData.username.length < 3) {
      newErrors.username = t("signup:usernameMinLength");
    }

    if (!formData.email.trim()) {
      newErrors.email = t("signup:emailRequired");
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t("signup:emailInvalid");
    }

    if (!formData.password) {
      newErrors.password = t("signup:passwordRequired");
    } else if (formData.password.length < 6) {
      newErrors.password = t("signup:passwordMinLength");
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = t("signup:confirmPasswordRequired");
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t("signup:passwordsDontMatch");
    }

    if (!formData.preferredLanguage) {
      newErrors.preferredLanguage = t("signup:languageRequired");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Prepare request body (excluding confirmPassword)
      const requestBody = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        preferredLanguage: formData.preferredLanguage,
      };

      const response = await fetch("http://localhost:8080/sigup/v1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Server error: ${response.status}`
        );
      }

      const data: TokenResponse = await response.json();

      if (data.accessToken && data.refreshToken) {
        authService.setTokens(data.accessToken, data.refreshToken);
      } else {
        throw new Error("Tokens not received from server");
      }

      // Save language preference
      setLanguage(formData.preferredLanguage);

      // Navigate to landing page on success
      navigate("/landing");
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : t("signup:signupError") || "An error occurred during signup"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SignupContainer>
      <SignupCard>
        <Title>{t("signup:title")}</Title>
        <Subtitle>{t("signup:subtitle")}</Subtitle>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="username">{t("signup:username")}</Label>
            <Input
              type="text"
              id="username"
              name="username"
              placeholder={t("signup:username")}
              value={formData.username}
              onChange={handleChange}
            />
            {errors.username && <ErrorMessage>{errors.username}</ErrorMessage>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">{t("signup:email")}</Label>
            <Input
              type="email"
              id="email"
              name="email"
              placeholder={t("signup:email")}
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="password">{t("signup:password")}</Label>
            <Input
              type="password"
              id="password"
              name="password"
              placeholder={t("signup:password")}
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <ErrorMessage>{errors.password}</ErrorMessage>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="confirmPassword">
              {t("signup:confirmPassword")}
            </Label>
            <Input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder={t("signup:confirmPassword")}
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <ErrorMessage>{errors.confirmPassword}</ErrorMessage>
            )}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="preferredLanguage">
              {t("signup:preferredLanguage")}
            </Label>
            <Select
              id="preferredLanguage"
              name="preferredLanguage"
              value={formData.preferredLanguage}
              onChange={handleChange}
            >
              <option value="">{t("signup:selectLanguage")}</option>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="telugu">Telugu</option>
              <option value="spanish">Spanish</option>
              <option value="french">French</option>
              <option value="german">German</option>
              <option value="italian">Italian</option>
              <option value="portuguese">Portuguese</option>
              <option value="chinese">Chinese</option>
              <option value="japanese">Japanese</option>
              <option value="korean">Korean</option>
              <option value="russian">Russian</option>
              <option value="arabic">Arabic</option>
            </Select>
            {errors.preferredLanguage && (
              <ErrorMessage>{errors.preferredLanguage}</ErrorMessage>
            )}
          </FormGroup>

          {submitError && <ErrorMessage>{submitError}</ErrorMessage>}

          <SubmitButton type="submit" disabled={isLoading}>
            {isLoading
              ? t("signup:signingUp") || "Signing Up..."
              : t("signup:signUp")}
          </SubmitButton>
        </Form>
      </SignupCard>
    </SignupContainer>
  );
};

export default Signup;
