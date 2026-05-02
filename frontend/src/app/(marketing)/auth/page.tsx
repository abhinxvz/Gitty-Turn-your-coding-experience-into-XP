"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Wrapper from "@/components/global/wrapper";
import Container from "@/components/global/container";
import { MagicCard } from "@/components/ui/magic-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  ShieldCheckIcon,
  DatabaseZapIcon,
  LockKeyholeIcon,
  SparklesIcon,
  Loader2Icon,
  UserPlusIcon,
  LogInIcon,
  CheckCircle2Icon,
} from "lucide-react";
import { toast } from "sonner";

type AuthTab = "login" | "register";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:3001";

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<AuthTab>("login");
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const canLogin = useMemo(
    () => loginForm.email.trim() && loginForm.password.trim(),
    [loginForm],
  );

  const canRegister = useMemo(() => {
    return (
      registerForm.username.trim() &&
      registerForm.email.trim() &&
      registerForm.password.trim() &&
      registerForm.confirmPassword.trim()
    );
  }, [registerForm]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canLogin || loading) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginForm.email.trim(),
          password: loginForm.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Login failed");
      }

      if (data?.token) {
        localStorage.setItem("gitty_token", data.token);
      }
      if (data?.user) {
        localStorage.setItem("gitty_user", JSON.stringify(data.user));
      }

      toast.success("Welcome back to Gitty!");
      window.location.href = "/dashboard";
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canRegister || loading) return;

    if (registerForm.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: registerForm.username.trim(),
          email: registerForm.email.trim(),
          password: registerForm.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Registration failed");
      }

      if (data?.token) {
        localStorage.setItem("gitty_token", data.token);
      }
      if (data?.user) {
        localStorage.setItem("gitty_user", JSON.stringify(data.user));
      }

      toast.success("Account created successfully!");
      window.location.href = "/dashboard";
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Registration failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Wrapper className="py-20 relative min-h-[calc(100vh-8rem)]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[42rem] h-56 bg-gradient-to-r from-sky-500/20 to-blue-600/20 blur-[8rem] -z-10" />

      <Container>
        <section className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-2xl bg-background/40 relative border border-border/50 h-full">
            <MagicCard
              gradientFrom="#38bdf8"
              gradientTo="#3b82f6"
              gradientColor="rgba(59,130,246,0.1)"
              className="p-6 md:p-8 rounded-2xl h-full overflow-hidden"
            >
              <div className="absolute -bottom-6 -right-6 bg-blue-500/20 w-32 h-32 blur-3xl z-0" />
              <div className="relative z-10 h-full flex flex-col">
                <p className="inline-flex items-center gap-2 text-xs md:text-sm text-primary/90 mb-4">
                  <SparklesIcon className="size-4" />
                  Secure Access to Gitty
                </p>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold !leading-tight">
                  Authenticate with{" "}
                  <span className="font-subheading italic">Neon-backed</span>{" "}
                  security
                </h1>

                <p className="text-muted-foreground mt-4 text-sm md:text-base max-w-xl">
                  Login or create your account to track coding activity, earn
                  XP, and join ranked 1v1 battles. Authentication is handled via
                  your backend API with JWT sessions and encrypted credentials.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      icon: DatabaseZapIcon,
                      title: "Neon PostgreSQL Ready",
                      text: "Optimized with connection pooling for scalable auth flows.",
                    },
                    {
                      icon: LockKeyholeIcon,
                      title: "JWT + bcrypt Security",
                      text: "Passwords are hashed and sessions are protected with signed tokens.",
                    },
                    {
                      icon: ShieldCheckIcon,
                      title: "Privacy-First by Design",
                      text: "Built for activity tracking without keylogging your typed code.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-border/60 bg-background/60 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <item.icon className="size-5 text-primary mt-0.5 shrink-0" />
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-auto pt-8 text-xs text-muted-foreground">
                  Need backend setup? Configure <code>DATABASE_URL</code> and{" "}
                  <code>JWT_SECRET</code> in your API environment.
                </p>
              </div>
            </MagicCard>
          </div>

          <div className="rounded-2xl bg-background/40 relative border border-border/50 h-full">
            <MagicCard
              gradientFrom="#38bdf8"
              gradientTo="#3b82f6"
              gradientColor="rgba(59,130,246,0.1)"
              className="p-6 md:p-8 rounded-2xl h-full overflow-hidden"
            >
              <div className="absolute -bottom-6 -right-6 bg-blue-500/20 w-32 h-32 blur-3xl z-0" />
              <div className="relative z-10">
                <Tabs
                  value={activeTab}
                  onValueChange={(v) => setActiveTab(v as AuthTab)}
                  className="w-full"
                >
                  <TabsList className="grid grid-cols-2 w-full bg-muted/60">
                    <TabsTrigger value="login" className="gap-2">
                      <LogInIcon className="size-4" />
                      Login
                    </TabsTrigger>
                    <TabsTrigger value="register" className="gap-2">
                      <UserPlusIcon className="size-4" />
                      Register
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="login" className="mt-6">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="you@example.com"
                          value={loginForm.email}
                          onChange={(e) =>
                            setLoginForm((p) => ({
                              ...p,
                              email: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                          id="login-password"
                          type="password"
                          placeholder="Enter your password"
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm((p) => ({
                              ...p,
                              password: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="blue"
                        size="lg"
                        className="w-full mt-2"
                        disabled={!canLogin || loading}
                      >
                        {loading && activeTab === "login" ? (
                          <Loader2Icon className="size-4 animate-spin" />
                        ) : (
                          <LogInIcon className="size-4" />
                        )}
                        Continue to Gitty
                      </Button>
                    </form>
                  </TabsContent>

                  <TabsContent value="register" className="mt-6">
                    <form onSubmit={handleRegister} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="register-username">Username</Label>
                        <Input
                          id="register-username"
                          placeholder="your_handle"
                          value={registerForm.username}
                          onChange={(e) =>
                            setRegisterForm((p) => ({
                              ...p,
                              username: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-email">Email</Label>
                        <Input
                          id="register-email"
                          type="email"
                          placeholder="you@example.com"
                          value={registerForm.email}
                          onChange={(e) =>
                            setRegisterForm((p) => ({
                              ...p,
                              email: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="register-password">Password</Label>
                          <Input
                            id="register-password"
                            type="password"
                            placeholder="Min 6 chars"
                            value={registerForm.password}
                            onChange={(e) =>
                              setRegisterForm((p) => ({
                                ...p,
                                password: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="register-confirm-password">
                            Confirm Password
                          </Label>
                          <Input
                            id="register-confirm-password"
                            type="password"
                            placeholder="Repeat password"
                            value={registerForm.confirmPassword}
                            onChange={(e) =>
                              setRegisterForm((p) => ({
                                ...p,
                                confirmPassword: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        variant="blue"
                        size="lg"
                        className="w-full mt-2"
                        disabled={!canRegister || loading}
                      >
                        {loading && activeTab === "register" ? (
                          <Loader2Icon className="size-4 animate-spin" />
                        ) : (
                          <CheckCircle2Icon className="size-4" />
                        )}
                        Create Secure Account
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>

                <p className="text-xs text-muted-foreground mt-6">
                  By continuing, you agree to Gitty&apos;s Terms and Privacy
                  Policy.
                </p>

                <div className="mt-5 text-sm text-muted-foreground">
                  <span>Back to </span>
                  <Link href="/" className="text-foreground hover:underline">
                    landing page
                  </Link>
                </div>
              </div>
            </MagicCard>
          </div>
        </section>
      </Container>
    </Wrapper>
  );
}
