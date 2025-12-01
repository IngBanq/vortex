import React from 'react';
import { Check, ChevronDown, Download, Share2, ShieldCheck, Building2, ArrowRight, AlertTriangle, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLocation } from "wouter";

export default function VerificationPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-blue-600">
            <div className="bg-blue-600 text-white p-1.5 rounded-md">
              <Building2 size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Vortex Bank</span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
            <span className="hidden sm:inline-block">Veilige Verificatie</span>
            <ShieldCheck className="text-green-600" size={20} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* Status Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-blue-600 p-6 text-white text-center">
              <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                <Check className="w-8 h-8 text-white" strokeWidth={3} />
              </div>
              <h1 className="text-2xl font-bold mb-1">Overschrijving in behandeling</h1>
              <p className="text-blue-100">Uw overschrijving is verwerkt</p>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col items-center justify-center py-4">
                <span className="text-slate-500 font-medium mb-1">Verzonden bedrag</span>
                <span className="text-4xl font-bold text-slate-900 tracking-tight">20 000,00 €</span>
                <Badge className="mt-3 bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-100 px-3 py-1 text-xs uppercase tracking-wider font-semibold">
                  Geverifieerd door Vortex
                </Badge>
              </div>

              <Separator className="my-6" />

              {/* Timeline */}
              <div className="relative pl-4 border-l-2 border-blue-100 space-y-8 ml-2 mb-8">
                <div className="relative">
                  <div className="absolute -left-[21px] bg-blue-600 h-4 w-4 rounded-full border-2 border-white ring-2 ring-blue-100"></div>
                  <p className="text-sm font-semibold text-blue-900">Verzonden</p>
                  <p className="text-xs text-slate-500">29/11/2025 om 11u30</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] bg-blue-600 h-4 w-4 rounded-full border-2 border-white ring-2 ring-blue-100 animate-pulse"></div>
                  <p className="text-sm font-semibold text-blue-900">In behandeling bij de bank</p>
                  <p className="text-xs text-slate-500">Verificatie bezig</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] bg-slate-200 h-4 w-4 rounded-full border-2 border-white"></div>
                  <p className="text-sm font-semibold text-slate-400">Geschatte aankomst</p>
                  <p className="text-xs text-slate-400">02/12/2025 rond 11u20</p>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Section */}
          <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-900 shadow-sm">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <AlertTitle className="text-red-800 font-bold flex items-center gap-2">
              Actie Vereist: Overschrijving Opgeschort
            </AlertTitle>
            <AlertDescription className="text-red-800/90 mt-2 space-y-3">
              <p>
                <strong>Belangrijke opmerking:</strong> Onderschepping van de overschrijving door de Europese Commissie ter rechtvaardiging van de middelen.
              </p>
              <div className="bg-white/60 p-3 rounded border border-red-100 flex items-center justify-between">
                <span className="text-sm font-medium">Te betalen regularisatiebelasting:</span>
                <span className="text-lg font-bold">976,00 €</span>
              </div>
              <Button 
                onClick={() => setLocation("/payment")}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold shadow-sm mt-2"
              >
                <Lock className="w-4 h-4 mr-2" />
                Betaal de vrijgavebelasting
              </Button>
            </AlertDescription>
          </Alert>

          {/* Details Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 space-y-6">
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <span className="w-1 h-6 bg-blue-600 rounded-full"></span>
                Transactiedetails
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Sender */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    Debetrekening (Afzender)
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-3">
                    <div>
                      <p className="text-xs text-slate-400">Rekeninghouder</p>
                      <p className="font-semibold text-slate-900">Vantex</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">IBAN</p>
                      <p className="font-mono text-sm text-slate-700 break-all">FR76 3123 3123 4500 7613 7591 130</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">BIC</p>
                      <p className="font-mono text-sm text-slate-700">TRBKFRPP</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Adres</p>
                      <p className="text-sm text-slate-700 leading-snug">
                        75 BOULEVARD HAUSSMAN<br/>
                        75008 PARIS, France
                      </p>
                    </div>
                  </div>
                </div>

                {/* Receiver */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
                    Creditrekening (Ontvanger)
                  </div>
                  <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 space-y-3">
                    <div>
                      <p className="text-xs text-slate-400">Rekeninghouder</p>
                      <p className="font-semibold text-slate-900">Nicolas Jan Van de poll</p>
                    </div>
                     <div>
                      <p className="text-xs text-slate-400">Bank</p>
                      <p className="font-medium text-slate-900">ING Bank</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">IBAN</p>
                      <p className="font-mono text-sm text-slate-700 break-all">NL95 INGB 0117 1983 66</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">BIC</p>
                      <p className="font-mono text-sm text-slate-700">INGBNL2A</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Adres</p>
                      <p className="text-sm text-slate-700 leading-snug">
                        Bijlmerdreef 106<br/>
                        1102 CT Amsterdam
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
               <div className="text-xs text-slate-400">
                  Ref: VTX-2025-9928-AB
               </div>
               <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2 h-8 text-xs">
                    <Share2 size={14} />
                    Delen
                  </Button>
                  <Button variant="default" size="sm" className="gap-2 h-8 text-xs bg-blue-600 hover:bg-blue-700">
                    <Download size={14} />
                    Ontvangstbewijs downloaden
                  </Button>
               </div>
            </div>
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
