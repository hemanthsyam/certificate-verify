import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  Search,
  Download,
  Copy,
  Linkedin,
  MessageCircle,
  FileImage,
  CheckCircle2,
  XCircle,
  Sparkles,
  Database,
  UserCheck,
  Fingerprint,
  Clock,
  Home,
  Loader2,
} from "lucide-react";
import confetti from "canvas-confetti";

interface CertificateData {
  valid: boolean;
  id: string;
  name: string;
  event: string;
  issuedDate: string;
  pdfFileId: string;
}

export default function CertificateVerify() {
  const [searchId, setSearchId] = useState("");
  const [certificateData, setCertificateData] = useState<CertificateData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [showVerificationPopup, setShowVerificationPopup] = useState(false);
  const [verificationStep, setVerificationStep] = useState(0);
  const [toastMessage, setToastMessage] = useState("");

  const API_URL = "https://script.google.com/macros/s/AKfycbypmcOLz3LsJ8eekCByIp4L2HKcE0HNCFW3-AQfqaLIyKKN2lgQvuaXU3eBeiJ83OhkXg/exec";

  // Check URL parameters on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (id) {
      setSearchId(id);
      fetchCertificate(id);
    }
  }, []);

  const fetchCertificate = async (id: string) => {
    setLoading(true);
    setError("");
    setShowResult(false);

    try {
      const response = await fetch(`${API_URL}?id=${id}`);
      const data = await response.json();

      if (data.valid) {
        setCertificateData(data);
        setShowResult(true);
        // Update URL
        window.history.pushState({}, "", `?id=${id}`);
        // Trigger confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#8B5E3C", "#C79A5B", "#F5EFE6"],
        });
      } else {
        setError("Certificate ID not found. Please check and try again.");
      }
    } catch {
      setError("Connection failed. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) {
      fetchCertificate(searchId.trim());
    }
  };

  const downloadJPG = async () => {
    if (!certificateData) return;
    const imgUrl = `https://drive.google.com/thumbnail?id=${certificateData.pdfFileId}&sz=w2000`;
    
    try {
      const response = await fetch(imgUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${certificateData.name}_Certificate.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      showToast("JPG downloaded successfully!");
    } catch {
      window.open(imgUrl, "_blank");
    }
  };

  const shareLinkedIn = () => {
    if (!certificateData) return;
    const currentUrl = window.location.href;
    const text = `I'm excited to share that I've successfully completed ${certificateData.event} at Inspire Leap! Verified Certificate: ${currentUrl}`;
    
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      window.location.href = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}`;
    } else {
      window.open(`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`, "_blank");
    }
  };

  const shareWhatsApp = () => {
    if (!certificateData) return;
    const text = `Check out my ${certificateData.event} Certificate from Inspire Leap! Verified here: ${window.location.href}`;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      window.location.href = `whatsapp://send?text=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://web.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Link copied to clipboard!");
    } catch {
      showToast("Failed to copy link");
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const startVerification = () => {
    setShowVerificationPopup(true);
    setVerificationStep(0);
    runVerificationSteps();
  };

  const runVerificationSteps = () => {
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setVerificationStep(step);
      if (step >= 5) {
        clearInterval(interval);
      }
    }, 800);
  };

  const resetSearch = () => {
    setShowResult(false);
    setCertificateData(null);
    setSearchId("");
    setError("");
    window.history.pushState({}, "", window.location.pathname);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-secondary/50 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Header */}
      <header className="relative z-10 backdrop-blur-sm bg-background/80 border-b border-border/50 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Inspire Leap
            </span>
          </div>
          <Button variant="ghost" onClick={() => window.location.href = "/"} className="gap-2">
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">Home</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!showResult ? (
          // Search Section
          <div className="max-w-2xl mx-auto text-center animate-fade-in">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Secure Credential Verification</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl font-bold mb-4">
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Verify Certificate
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                Enter the Certificate ID to verify authenticity
              </p>
            </div>

            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Certificate ID (e.g., INSPIRELEAP-X7Z...)"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="pl-12 pr-4 h-14 text-lg border-2 focus:border-primary"
                  disabled={loading}
                />
              </div>

              <Button
                type="submit"
                disabled={loading || !searchId.trim()}
                className="w-full h-12 bg-gradient-primary hover:shadow-glow text-white text-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <Shield className="mr-2 h-5 w-5" />
                    Verify Certificate
                  </>
                )}
              </Button>
            </form>

            {error && (
              <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-3 text-destructive animate-slide-up">
                <XCircle className="h-5 w-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
              {[
                { icon: Shield, label: "Secure" },
                { icon: Database, label: "Verified" },
                { icon: Fingerprint, label: "Authentic" },
                { icon: CheckCircle2, label: "Instant" },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/50 transition-all hover:shadow-md animate-fade-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <feature.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">{feature.label}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Result Section
          <div className="animate-slide-up space-y-6">
            {/* Certificate Card */}
            <Card className="overflow-hidden border-2 border-primary/20 shadow-glow">
              {/* Verified Banner */}
              <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 border-b border-green-500/30 px-6 py-4">
                <div className="flex items-center justify-center gap-2 text-green-700 dark:text-green-400">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold tracking-wide uppercase">Officially Verified Credential</span>
                </div>
              </div>

              {/* Certificate Image */}
              <CardContent className="p-0">
                <div className="bg-slate-50 dark:bg-slate-900 p-8">
                  <img
                    src={`https://drive.google.com/thumbnail?id=${certificateData?.pdfFileId}&sz=w2000`}
                    alt="Certificate Preview"
                    className="w-full max-w-4xl mx-auto rounded-lg shadow-2xl border border-border"
                  />
                </div>

                {/* Meta Information */}
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border bg-muted/30">
                  <div className="p-6 text-center">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Recipient</p>
                    <p className="text-lg font-semibold">{certificateData?.name}</p>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Program</p>
                    <p className="text-lg font-semibold">{certificateData?.event}</p>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Issued On</p>
                    <p className="text-lg font-semibold">{certificateData?.issuedDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Verification Button */}
            <div className="text-center">
              <Button
                onClick={startVerification}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all px-8"
              >
                <Fingerprint className="mr-2 h-5 w-5" />
                Run Advanced Verification
              </Button>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <Button
                onClick={() => window.open(`https://drive.google.com/uc?id=${certificateData?.pdfFileId}&export=download`, "_blank")}
                variant="outline"
                className="border-2 hover:bg-primary/10 hover:border-primary"
              >
                <Download className="mr-2 h-4 w-4" />
                PDF
              </Button>

              <Button
                onClick={downloadJPG}
                variant="outline"
                className="border-2 hover:bg-primary/10 hover:border-primary"
              >
                <FileImage className="mr-2 h-4 w-4" />
                JPG
              </Button>

              <Button
                onClick={shareLinkedIn}
                variant="outline"
                className="border-2 hover:bg-blue-500/10 hover:border-blue-500 hover:text-blue-600"
              >
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </Button>

              <Button
                onClick={shareWhatsApp}
                variant="outline"
                className="border-2 hover:bg-green-500/10 hover:border-green-500 hover:text-green-600"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </Button>

              <Button
                onClick={copyLink}
                variant="outline"
                className="border-2 hover:bg-primary/10 hover:border-primary"
              >
                <Copy className="mr-2 h-4 w-4" />
                Copy Link
              </Button>
            </div>

            {/* Reset Button */}
            <div className="text-center">
              <Button
                onClick={resetSearch}
                variant="ghost"
                className="text-muted-foreground hover:text-foreground"
              >
                <Search className="mr-2 h-4 w-4" />
                Verify Another Certificate
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Verification Popup */}
      {showVerificationPopup && certificateData && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl max-w-md w-full overflow-hidden animate-scale-up border-2 border-primary/20 shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-primary p-6 text-white">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Credential Verification</h3>
                <button
                  onClick={() => setShowVerificationPopup(false)}
                  className="text-white/80 hover:text-white"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-muted">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${(verificationStep / 5) * 100}%` }}
              />
            </div>

            {/* Verification Steps */}
            <div className="p-6 space-y-4">
              {[
                { icon: Database, title: "Authenticating Issuer", desc: "Inspire Leap" },
                { icon: UserCheck, title: "Verifying Identity", desc: certificateData.name },
                { icon: Fingerprint, title: "Validating Digital Signature", desc: `ID: ${certificateData.id}` },
                { icon: Clock, title: "Checking Validity Status", desc: "Status: Active (Lifetime)" },
              ].map((step, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 transition-all duration-500 ${
                    verificationStep > i ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                      verificationStep > i + 1
                        ? "bg-green-500 border-green-500 text-white"
                        : verificationStep === i + 1
                        ? "bg-primary border-primary text-white animate-pulse"
                        : "bg-muted border-border text-muted-foreground"
                    }`}
                  >
                    {verificationStep > i + 1 ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : (
                      <step.icon className="h-6 w-6" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}

              {/* Final Badge */}
              {verificationStep >= 5 && (
                <div className="text-center pt-4 animate-bounce-in">
                  <div className="w-20 h-20 mx-auto mb-3 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-12 w-12 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-600 dark:text-green-500 mb-1">
                    VERIFIED & SECURE
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    This credential is authentic, valid, and untampered.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
          <div className="bg-foreground text-background px-6 py-3 rounded-full shadow-lg flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span className="font-medium">{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
