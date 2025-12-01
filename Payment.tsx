import React from 'react';
import { Building2, Copy, ArrowLeft, ShieldAlert, CreditCard, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function PaymentPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      description: `${label} gekopieerd naar klembord`,
      duration: 2000,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-blue-600 cursor-pointer" onClick={() => setLocation("/")}>
            <div className="bg-blue-600 text-white p-1.5 rounded-md">
              <Building2 size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Vortex Bank</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setLocation("/")} className="text-slate-500 hover:text-slate-900">
            <ArrowLeft size={16} className="mr-2" />
            Terug
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4 sm:px-6">
        <div className="max-w-xl mx-auto space-y-6">
          
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Regularisatie van kosten</h1>
            <p className="text-slate-500">Voer de onderstaande overschrijving uit om het geld vrij te geven</p>
          </div>

          <Alert className="bg-amber-50 border-amber-200 text-amber-900">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <AlertTitle className="font-semibold text-amber-800 mb-1">Actie vereist: 976,00 €</AlertTitle>
            <AlertDescription className="text-amber-800/80 text-sm">
              Dit bedrag komt overeen met de regularisatiebelasting die door de Europese Commissie wordt gevraagd.
            </AlertDescription>
          </Alert>

          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
              <CardTitle className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <CreditCard size={20} className="text-blue-600" />
                Bankgegevens voor betaling
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                
                {/* Beneficiary Name */}
                <div className="p-5 hover:bg-slate-50 transition-colors group">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Begunstigde (Rekeninghouder)</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard("CORALIE MELANIE BLANDINE THUILIER", "Rekeninghouder")}>
                      <Copy size={14} className="text-blue-600" />
                    </Button>
                  </div>
                  <p className="font-semibold text-slate-900 break-words select-all">CORALIE MELANIE BLANDINE THUILIER</p>
                </div>

                {/* IBAN */}
                <div className="p-5 hover:bg-slate-50 transition-colors group bg-blue-50/30">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">IBAN</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard("GB29 CLJU 0413 0767 6387 45", "IBAN")}>
                      <Copy size={14} className="text-blue-600" />
                    </Button>
                  </div>
                  <p className="font-mono text-lg font-bold text-slate-900 break-all select-all tracking-tight">
                    GB29 CLJU 0413 0767 6387 45
                  </p>
                </div>

                {/* BIC */}
                <div className="p-5 hover:bg-slate-50 transition-colors group">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">BIC / SWIFT-code</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard("CLJUGB21", "BIC")}>
                      <Copy size={14} className="text-blue-600" />
                    </Button>
                  </div>
                  <p className="font-mono text-base text-slate-900 select-all">CLJUGB21</p>
                </div>

                 <div className="grid grid-cols-2 divide-x divide-slate-100">
                    {/* Reference */}
                    <div className="p-5 hover:bg-slate-50 transition-colors group">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Referentie</span>
                      </div>
                      <p className="font-medium text-slate-900 select-all">service</p>
                    </div>

                    {/* Transfer Type */}
                    <div className="p-5 hover:bg-slate-50 transition-colors group">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Type</span>
                      </div>
                       <div className="flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-green-600" />
                        <p className="font-medium text-slate-900">Onmiddellijk</p>
                      </div>
                    </div>
                 </div>

              </div>
            </CardContent>
          </Card>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
            <p className="flex gap-2">
              <span className="font-bold">Opmerking:</span>
              Zodra de overschrijving is uitgevoerd, wordt het geld automatisch binnen 2 werkuren vrijgegeven.
            </p>
          </div>

          {/* Footer */}
          <footer className="py-8 border-t border-slate-200 mt-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
              <div className="col-span-2 md:col-span-1 space-y-2">
                <h3 className="font-bold text-blue-900">Vortex Bank</h3>
                <p className="text-slate-500 text-xs">Uw vertrouwde bankpartner</p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900">Diensten</h4>
                <ul className="space-y-2 text-slate-500 text-xs">
                  <li><a href="#" className="hover:text-blue-600">Rekeningen</a></li>
                  <li><a href="#" className="hover:text-blue-600">Overschrijvingen</a></li>
                  <li><a href="#" className="hover:text-blue-600">Sparen</a></li>
                  <li><a href="#" className="hover:text-blue-600">Kredieten</a></li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900">Ondersteuning</h4>
                <ul className="space-y-2 text-slate-500 text-xs">
                  <li><a href="#" className="hover:text-blue-600">Helpcentrum</a></li>
                  <li><a href="#" className="hover:text-blue-600">Contact</a></li>
                  <li><a href="#" className="hover:text-blue-600">Veelgestelde vragen</a></li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900">Juridisch</h4>
                <ul className="space-y-2 text-slate-500 text-xs">
                  <li><a href="#" className="hover:text-blue-600">Voorwaarden</a></li>
                  <li><a href="#" className="hover:text-blue-600">Privacy</a></li>
                  <li><a href="#" className="hover:text-blue-600">Veiligheid</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
              &copy; 2025 Vortex Bank. Alle rechten voorbehouden.
            </div>
          </footer>

        </div>
      </main>
    </div>
  );
}
