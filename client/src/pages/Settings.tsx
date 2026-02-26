import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useProfile, useUpdateProfile, useUpgradeProfile } from "@/hooks/use-profile";
import { useToast } from "@/hooks/use-toast";
import { Crown, Palette, Save, Check } from "lucide-react";

export default function Settings() {
  const { data: profile, isLoading } = useProfile();
  const { mutate: updateProfile, isPending: isUpdating } = useUpdateProfile();
  const { mutate: upgradeProfile, isPending: isUpgrading } = useUpgradeProfile();
  const { toast } = useToast();

  const [form, setForm] = useState({
    brandColor: "#0f0f0f",
    defaultStyle: "Black Luxury Studio"
  });

  useEffect(() => {
    if (profile) {
      setForm({
        brandColor: profile.brandColor || "#0f0f0f",
        defaultStyle: profile.defaultStyle || "Black Luxury Studio"
      });
    }
  }, [profile]);

  const handleSave = () => {
    updateProfile(form, {
      onSuccess: () => {
        toast({ title: "Settings saved", description: "Your brand kit has been updated." });
      },
      onError: (err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    });
  };

  const handleUpgrade = () => {
    upgradeProfile(undefined, {
      onSuccess: () => {
        toast({ title: "Upgraded to Pro!", description: "Welcome to PRISM PRO." });
      },
      onError: (err) => {
        toast({ title: "Upgrade failed", description: err.message, variant: "destructive" });
      }
    });
  };

  if (isLoading) return <DashboardLayout><div className="animate-pulse h-96 bg-white/5 rounded-2xl" /></DashboardLayout>;

  const isPro = profile?.role === "pro";

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">Brand Kit & Settings</h1>
          <p className="text-muted-foreground">Manage your defaults and subscription.</p>
        </div>

        <div className="grid md:grid-cols-[1fr_300px] gap-8">
          {/* Settings Form */}
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <Palette className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">Visual Defaults</h2>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Brand Accent Color</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="color" 
                      value={form.brandColor}
                      onChange={(e) => setForm({...form, brandColor: e.target.value})}
                      disabled={!isPro}
                      className="w-12 h-12 rounded bg-transparent border-0 cursor-pointer disabled:opacity-50"
                    />
                    <input 
                      type="text" 
                      value={form.brandColor}
                      onChange={(e) => setForm({...form, brandColor: e.target.value})}
                      disabled={!isPro}
                      className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white font-mono disabled:opacity-50 focus:outline-none focus:border-primary"
                    />
                  </div>
                  {!isPro && <p className="text-xs text-primary mt-2 flex items-center gap-1"><Crown className="w-3 h-3"/> Pro feature</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Default Style Preset</label>
                  <select 
                    value={form.defaultStyle}
                    onChange={(e) => setForm({...form, defaultStyle: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary appearance-none"
                  >
                    <option value="Black Luxury Studio">Black Luxury Studio</option>
                    <option value="White Minimal Ecommerce">White Minimal Ecommerce</option>
                    <option value="Marble Premium">Marble Premium</option>
                  </select>
                </div>

                <div className="pt-4 flex justify-end">
                  <button 
                    onClick={handleSave}
                    disabled={isUpdating}
                    className="flex items-center gap-2 px-6 py-2.5 bg-white text-black font-medium rounded-xl hover:bg-white/90 transition-colors disabled:opacity-50"
                  >
                    {isUpdating ? <span className="animate-spin text-xl">⍥</span> : <Save className="w-4 h-4" />}
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Panel */}
          <div>
            <div className={`rounded-2xl p-6 border ${isPro ? 'bg-primary/10 border-primary/30' : 'glass-panel border-white/10'}`}>
              <div className="flex items-center gap-2 mb-4">
                <Crown className={`w-6 h-6 ${isPro ? 'text-primary' : 'text-muted-foreground'}`} />
                <h3 className="text-lg font-bold">{isPro ? 'Pro Plan Active' : 'Free Plan'}</h3>
              </div>
              
              {!isPro ? (
                <>
                  <p className="text-sm text-muted-foreground mb-6">Upgrade to unlock unlimited generations, brand colors, and watermark removal.</p>
                  <ul className="space-y-3 mb-8">
                    {['Unlimited generations', 'Custom brand colors', 'Priority processing', 'Commercial rights'].map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-white/80">
                        <Check className="w-4 h-4 text-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={handleUpgrade}
                    disabled={isUpgrading}
                    className="w-full py-3 rounded-xl bg-gradient-gold text-black font-bold hover-glow-gold transition-all disabled:opacity-50"
                  >
                    {isUpgrading ? 'Upgrading...' : 'Upgrade Now - $29/mo'}
                  </button>
                </>
              ) : (
                <>
                  <p className="text-sm text-primary mb-6">You have full access to all premium features.</p>
                  <div className="text-sm text-white/60 mb-2">Next billing date: <span className="text-white">Oct 1, 2025</span></div>
                  <button className="w-full py-2 mt-4 rounded-lg bg-black/50 border border-white/10 text-white hover:bg-white/5 transition-colors text-sm">
                    Manage Billing
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
