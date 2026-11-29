import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";

export default function HeaderWithBackButton({ onBack }: { onBack: () => void }) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 sm:px-8 lg:px-12 py-6">
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="hover:bg-gray-100 -ml-2"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Patients
      </Button>
    </div>
  );
}
