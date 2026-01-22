"use client";

import { useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Camera,
  MapPin,
  ChevronRight,
  Check,
  Loader2,
  AlertTriangle,
  X,
  ImagePlus,
} from "lucide-react";

import MobileLayout from "@/components/layout/MobileLayout";
import { Button } from "@/components/ui/button";
import { issueTypeLabels, issueTypeIcons } from "@/types/issue";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

/* ---------------- types ---------------- */
const steps = [
  { id: "capture", label: "Photo" },
  { id: "location", label: "Location" },
  // { id: "details", label: "Details" },
  { id: "review", label: "Review & Submit" },
];

/* ---------------- component ---------------- */
export default function ReportIssue() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEmergency = searchParams.get("emergency") === "true";
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState("capture");
  const [images, setImages] = useState([]);
  const [location, setLocation] = useState({ address: "", detected: false });
  const [issueType, setIssueType] = useState("");
  const [description, setDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const currentStepIndex = steps.findIndex(
    (s) => s.id === currentStep
  );

  /* ---------------- handlers ---------------- */
  const handleCameraCapture = () => cameraInputRef.current?.click();
  const handleGallerySelect = () => galleryInputRef.current?.click();

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (images.length >= 6) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        setImages((prev) =>
          prev.length >= 6 ? prev : [...prev, event.target.result]
        );
      };
      reader.readAsDataURL(file);
    });

    e.target.value = "";
  };

  const handleRemoveImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleDetectLocation = () => {
    setLocation({ address: "Detecting...", detected: false });
    setTimeout(() => {
      setLocation({
        address: "Main Market Road, Sector 15, South Delhi",
        detected: true,
      });
    }, 1500);
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAiResult({ type: "pothole", confidence: 0.89 });
      setIssueType("pothole");
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);

    toast({
      title: "✅ Issue Reported Successfully!",
      description:
        "Your complaint ID: ISS-2024-006. Track it in My Issues.",
    });

    router.push("/home");
  };

  const canProceed = () => {
    if (currentStep === "capture") return images.length > 0;
    if (currentStep === "location") {
      return description.trim().length > 0;
    }

    if (currentStep === "details") return issueType !== "";
    return true;
  };

  const nextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStep(steps[currentStepIndex + 1].id);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1].id);
    }
  };

  /* ---------------- render ---------------- */
  return (
    <MobileLayout showNav={false}>
      <div className="flex flex-col h-[calc(100vh-3.5rem)]">

        {/* Progress */}
        <div className="px-4 py-3 border-b border-border">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold",
                    index < currentStepIndex
                      ? "bg-success text-success-foreground"
                      : index === currentStepIndex
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  )}
                >
                  {index < currentStepIndex ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "w-8 h-0.5 mx-1",
                      index < currentStepIndex ? "bg-success" : "bg-muted"
                    )}
                  />
                )}
              </div>
            ))}
          </div>
          <p className="text-sm font-medium text-center">
            {steps[currentStepIndex].label}
          </p>
        </div>

        {/* Emergency */}
        {isEmergency && (
          <div className="mx-4 mt-3 p-2 bg-critical/10 border border-critical/20 rounded-lg flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-critical" />
            <span className="text-xs font-medium text-critical">
              Emergency Report Mode
            </span>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">

          {/* CAPTURE */}
          {currentStep === "capture" && (
            <div className="space-y-6">
              {/* Hidden Inputs */}
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />

              {/* PRIMARY ACTION – Camera */}
              <button
                onClick={handleCameraCapture}
                disabled={images.length >= 6}
                className="w-full h-44 rounded-3xl
        bg-primary/10 border border-primary/20
        flex flex-col items-center justify-center gap-3
        text-primary transition active:scale-[0.98]
        disabled:opacity-50 disabled:active:scale-100"
              >
                <Camera className="w-10 h-10" />
                <span className="text-sm font-semibold">
                  Take a Photo
                </span>
                <span className="text-xs text-primary/70">
                  Best results in daylight
                </span>
              </button>

              {/* SECONDARY ACTION – Gallery */}
              <Button
                variant="outline"
                onClick={handleGallerySelect}
                disabled={images.length >= 6}
                className="w-full h-12 rounded-xl"
              >
                <ImagePlus className="w-5 h-5 mr-2" />
                Choose from Gallery
              </Button>

              {/* PREVIEWS */}
              {images.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-medium">
                    Photos ({images.length}/6)
                  </p>

                  <div className="grid grid-cols-3 gap-3">
                    {images.slice(0, 6).map((img, index) => (
                      <div
                        key={index}
                        className="relative aspect-square rounded-xl overflow-hidden"
                      >
                        <img
                          src={img}
                          className="w-full h-full object-cover"
                        />

                        <button
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-1 right-1
              w-6 h-6 rounded-full
              bg-black/70 flex items-center justify-center"
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* LOCATION */}
          {currentStep === "location" && (
            <div className="space-y-4">
              {/* <div className="h-48 rounded-xl bg-primary/5 border relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin
                    className={cn(
                      "w-8 h-8",
                      location.detected ? "text-success" : "text-muted-foreground"
                    )}
                  />
                </div>
                {location.detected && (
                  <div className="absolute bottom-3 left-3 right-3 bg-card rounded-lg p-2">
                    <p className="text-xs font-medium">{location.address}</p>
                  </div>
                )}
              </div> */}
              <div className="grid grid-cols-3 gap-3">
                {images.slice(0, 6).map((img, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-2xl overflow-hidden bg-black/5"
                  >
                    <img
                      src={img}
                      className="w-full h-full object-cover"
                      alt={`location-preview-${index}`}
                    />

                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-1 right-1
          w-6 h-6 rounded-full
          bg-black/70 flex items-center justify-center"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ))}
              </div>


              <Textarea
                placeholder="Add description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              {/* <Button onClick={handleDetectLocation} className="w-full">
                <MapPin className="w-4 h-4 mr-2" />
                {location.detected ? "Location Detected ✓" : "Detect My Location"}
              </Button> */}
            </div>
          )}

          {/* DETAILS */}
          {currentStep === "details" && (
            <div className="space-y-4">
              <div className="p-4 bg-primary/5 rounded-xl">
                {!aiResult && !isAnalyzing && (
                  <Button size="sm" onClick={handleAnalyze}>
                    Analyze Photo
                  </Button>
                )}
                {isAnalyzing && (
                  <div className="flex items-center gap-2 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </div>
                )}
              </div>

              <Select value={issueType} onValueChange={setIssueType}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose issue type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(issueTypeLabels).map((type) => (
                    <SelectItem key={type} value={type}>
                      {issueTypeLabels[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Textarea
                placeholder="Add description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          )}

          {/* REVIEW */}
          {currentStep === "review" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {images.slice(0, 6).map((img, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-2xl overflow-hidden bg-black/5"
                  >
                    <img
                      src={img}
                      className="w-full h-full object-cover"
                      alt={`location-preview-${index}`}
                    />
                  </div>
                ))}
              </div>
              {/* <p className="font-medium">
                {issueTypeIcons[issueType]} {issueTypeLabels[issueType]}
              </p> */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-foreground">
                  Description
                </h3>

                <div className="min-h-30 rounded-xl border bg-muted/30 p-3">
                  {description ? (
                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                      {description}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">
                      No description provided
                    </p>
                  )}
                </div>
              </div>

              {/* <p className="text-sm">{location.address}</p> */}
            </div>
          )}
        </div>

        {/* Bottom */}
        <div className="p-4 border-t">
          <div className="flex gap-3">
            {currentStepIndex > 0 && (
              <Button variant="outline" onClick={prevStep} className="flex-1">
                Back
              </Button>
            )}
            <Button
              onClick={currentStep === "review" ? handleSubmit : nextStep}
              disabled={!canProceed() || isSubmitting}
              className="flex-1"
            >
              {currentStep === "review" ? "Submit Report" : "Continue"}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
