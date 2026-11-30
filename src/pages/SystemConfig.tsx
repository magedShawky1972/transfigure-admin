import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, Mail, Bell, Link2, Database, Key, Plus, Trash2, Copy, MessageCircle, Save, Clock, Eye, EyeOff, Loader2, Pencil } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface ConfigItem {
  name: string;
  description: string;
  usedIn: string[];
  icon: any;
  category: string;
  secretType?: string;
}

interface SecretValues {
  [key: string]: Record<string, string>;
}

interface ApiKey {
  id: string;
  api_key: string;
  description: string;
  is_active: boolean;
  allow_sales_header: boolean;
  allow_sales_line: boolean;
  allow_payment: boolean;
  allow_customer: boolean;
  allow_supplier: boolean;
  allow_supplier_product: boolean;
  allow_brand: boolean;
  allow_product: boolean;
  allow_zk_attendance: boolean;
  allow_salla_transaction: boolean;
  allow_crm: boolean;
  allow_bank_treasury: boolean;
  allow_purple_transaction: boolean;
  created_at: string;
}

interface WhatsAppConfig {
  id?: string;
  mobile_number: string;
  webhook_url: string;
  status_callback_url: string;
  is_active: boolean;
}

interface IdleTimeoutConfig {
  enabled: boolean;
  timeout_minutes: number;
}

const SystemConfig = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState({
    allow_sales_header: false,
    allow_sales_line: false,
    allow_payment: false,
    allow_customer: false,
    allow_supplier: false,
    allow_supplier_product: false,
    allow_brand: false,
    allow_product: false,
    allow_zk_attendance: false,
    allow_salla_transaction: false,
    allow_crm: false,
    allow_bank_treasury: false,
    allow_purple_transaction: false,
  });
  const [editingApiKey, setEditingApiKey] = useState<ApiKey | null>(null);
  const [whatsappConfig, setWhatsappConfig] = useState<WhatsAppConfig>({
    mobile_number: "",
    webhook_url: "",
    status_callback_url: "",
    is_active: true,
  });
  const [savingWhatsapp, setSavingWhatsapp] = useState(false);
  const [idleTimeoutConfig, setIdleTimeoutConfig] = useState<IdleTimeoutConfig>({
    enabled: true,
    timeout_minutes: 180,
  });
  const [savingIdleTimeout, setSavingIdleTimeout] = useState(false);
  const [visibleSecrets, setVisibleSecrets] = useState<Record<string, boolean>>({});
  const [secretValues, setSecretValues] = useState<SecretValues>({});
  const [loadingSecrets, setLoadingSecrets] = useState<Record<string, boolean>>({});
  const [koonApiKey, setKoonApiKey] = useState("");
  const [koonKeyConfigured, setKoonKeyConfigured] = useState(false);
  const [koonEnv, setKoonEnv] = useState<"test" | "production">("test");
  const [koonKeys, setKoonKeys] = useState<Record<"test" | "production", { configured: boolean; masked: string | null }>>({
    test: { configured: false, masked: null }, production: { configured: false, masked: null },
  });
  const [revealedKoon, setRevealedKoon] = useState<Partial<Record<"test" | "production", string>>>({});
  const [showKoonInput, setShowKoonInput] = useState(false);
  const toggleRevealKoon = async (env: "test" | "production") => {
    if (revealedKoon[env]) { setRevealedKoon((r) => ({ ...r, [env]: undefined })); return; }
    try {
      const { data, error } = await supabase.functions.invoke("manage-koon-api-key", { method: "POST", body: { reveal: env } });
      if (error) throw error;
      setRevealedKoon((r) => ({ ...r, [env]: data?.apiKey }));
    } catch (error: any) {
      toast({ title: "Error", description: await getKoonFunctionError(error, "Failed to show KOON API key"), variant: "destructive" });
    }
  };
  const [koonEditEnv, setKoonEditEnv] = useState<"test" | "production">("test");
  const [koonKeyUpdatedAt, setKoonKeyUpdatedAt] = useState<string | null>(null);
  const [loadingKoonKey, setLoadingKoonKey] = useState(true);
  const [savingKoonKey, setSavingKoonKey] = useState(false);

  useEffect(() => {
    checkAdminAccess();
    loadApiKeys();
    loadWhatsappConfig();
    loadIdleTimeoutConfig();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      const { data: roleData, error: roleError } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (roleError || !roleData) {
        toast({
          title: "Access Denied",
          description: "You don't have permission to access this page.",
          variant: "destructive",
        });
        navigate("/");
        return;
      }

      setIsAdmin(true);
      await loadKoonApiKey();
    } catch (error) {
      console.error("Error checking admin access:", error);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const getKoonFunctionError = async (error: any, fallback: string) => {
    if (error instanceof FunctionsHttpError) {
      const details = await error.context.json().catch(() => null);
      return details?.error || fallback;
    }
    return error?.message || fallback;
  };

  const applyKoonSettings = (data: any) => {
    const env = data?.environment === "production" ? "production" : "test";
    setKoonEnv(env);
    setKoonKeys({
      test: data?.test || { configured: false, masked: null },
      production: data?.production || { configured: false, masked: null },
    });
    setKoonKeyConfigured(Boolean(data?.[env]?.configured));
    setKoonKeyUpdatedAt(data?.updated_at || null);
  };

  const loadKoonApiKey = async () => {
    setLoadingKoonKey(true);
    try {
      const { data, error } = await supabase.functions.invoke("manage-koon-api-key", { method: "GET" });
      if (error) throw error;
      applyKoonSettings(data);
      setKoonEditEnv(data?.environment === "production" ? "production" : "test");
    } catch (error: any) {
      toast({ title: "Error", description: await getKoonFunctionError(error, "Failed to load KOON settings"), variant: "destructive" });
    } finally {
      setLoadingKoonKey(false);
    }
  };

  const saveKoonSettings = async (environment: "test" | "production", apiKey?: string) => {
    setSavingKoonKey(true);
    try {
      const { data, error } = await supabase.functions.invoke("manage-koon-api-key", {
        method: "POST",
        body: apiKey ? { environment, apiKey } : { environment },
      });
      if (error) throw error;
      applyKoonSettings(data);
      setKoonApiKey("");
      setRevealedKoon({});
      toast({
        title: "Saved",
        description: `KOON is now using ${environment === "production" ? "Production" : "Test"}. New sends, backfill and retries will use this key.`,
      });
    } catch (error: any) {
      toast({ title: "Error", description: await getKoonFunctionError(error, "Failed to save KOON settings"), variant: "destructive" });
    } finally {
      setSavingKoonKey(false);
    }
  };

  const handleSaveKoonApiKey = async () => {
    if (!koonApiKey.trim()) return;
    // Saving a key for an environment also makes it the active one.
    await saveKoonSettings(koonEditEnv, koonApiKey.trim());
  };

  const loadApiKeys = async () => {
    const { data, error } = await supabase
      .from("api_keys")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading API keys:", error);
      return;
    }

    setApiKeys(data || []);
  };

  const loadWhatsappConfig = async () => {
    const { data, error } = await supabase
      .from("whatsapp_config")
      .select("*")
      .eq("is_active", true)
      .maybeSingle();

    if (error) {
      console.error("Error loading WhatsApp config:", error);
      return;
    }

    if (data) {
      setWhatsappConfig({
        id: data.id,
        mobile_number: data.mobile_number || "",
        webhook_url: data.webhook_url || "",
        status_callback_url: data.status_callback_url || "",
        is_active: data.is_active,
      });
    }
  };

  const handleSaveWhatsappConfig = async () => {
    if (!whatsappConfig.mobile_number.trim()) {
      toast({
        title: "Error",
        description: "Please enter a mobile number",
        variant: "destructive",
      });
      return;
    }

    setSavingWhatsapp(true);
    try {
      if (whatsappConfig.id) {
        // Update existing
        const { error } = await supabase
          .from("whatsapp_config")
          .update({
            mobile_number: whatsappConfig.mobile_number,
            webhook_url: whatsappConfig.webhook_url,
            status_callback_url: whatsappConfig.status_callback_url,
          })
          .eq("id", whatsappConfig.id);

        if (error) throw error;
      } else {
        // Insert new
        const { error } = await supabase
          .from("whatsapp_config")
          .insert({
            mobile_number: whatsappConfig.mobile_number,
            webhook_url: whatsappConfig.webhook_url,
            status_callback_url: whatsappConfig.status_callback_url,
            is_active: true,
          });

        if (error) throw error;
      }

      toast({
        title: "Success",
        description: "WhatsApp configuration saved successfully",
      });
      loadWhatsappConfig();
    } catch (error) {
      console.error("Error saving WhatsApp config:", error);
      toast({
        title: "Error",
        description: "Failed to save WhatsApp configuration",
        variant: "destructive",
      });
    } finally {
      setSavingWhatsapp(false);
    }
  };

  const loadIdleTimeoutConfig = async () => {
    const { data, error } = await supabase
      .from("system_settings")
      .select("*")
      .eq("setting_key", "idle_timeout")
      .maybeSingle();

    if (error) {
      console.error("Error loading idle timeout config:", error);
      return;
    }

    if (data && data.setting_value) {
      const value = data.setting_value as unknown as IdleTimeoutConfig;
      setIdleTimeoutConfig({
        enabled: value.enabled ?? true,
        timeout_minutes: value.timeout_minutes ?? 180,
      });
    }
  };

  const handleSaveIdleTimeoutConfig = async () => {
    setSavingIdleTimeout(true);
    try {
      const { data: existing } = await supabase
        .from("system_settings")
        .select("id")
        .eq("setting_key", "idle_timeout")
        .maybeSingle();

      const settingValueJson = { enabled: idleTimeoutConfig.enabled, timeout_minutes: idleTimeoutConfig.timeout_minutes };

      if (existing) {
        const { error } = await supabase
          .from("system_settings")
          .update({
            setting_value: settingValueJson,
            updated_at: new Date().toISOString(),
          })
          .eq("setting_key", "idle_timeout");

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("system_settings")
          .insert([{
            setting_key: "idle_timeout",
            setting_value: settingValueJson,
          }]);

        if (error) throw error;
      }

      toast({
        title: "Success",
        description: "Idle timeout configuration saved successfully",
      });
    } catch (error) {
      console.error("Error saving idle timeout config:", error);
      toast({
        title: "Error",
        description: "Failed to save idle timeout configuration",
        variant: "destructive",
      });
    } finally {
      setSavingIdleTimeout(false);
    }
  };

  const generateApiKey = () => {
    return `ek_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
  };

  const handleCreateApiKey = async () => {
    if (!description.trim()) {
      toast({
        title: "Error",
        description: "Please enter a description for the API key",
        variant: "destructive",
      });
      return;
    }

    const newApiKey = generateApiKey();

    const { error } = await supabase.from("api_keys").insert({
      api_key: newApiKey,
      description: description.trim(),
      ...permissions,
    });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to create API key",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success",
      description: "API key created successfully",
    });

    setDescription("");
    setPermissions({
      allow_sales_header: false,
      allow_sales_line: false,
      allow_payment: false,
      allow_customer: false,
      allow_supplier: false,
      allow_supplier_product: false,
      allow_brand: false,
      allow_product: false,
      allow_zk_attendance: false,
      allow_salla_transaction: false,
      allow_crm: false,
      allow_bank_treasury: false,
      allow_purple_transaction: false,
    });
    loadApiKeys();
  };

  const handleDeleteApiKey = async (id: string) => {
    const { error } = await supabase.from("api_keys").delete().eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete API key",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success",
      description: "API key deleted successfully",
    });

    loadApiKeys();
  };

  const openEditApiKey = (key: ApiKey) => {
    setEditingApiKey({ ...key });
  };

  const handleUpdateApiKey = async () => {
    if (!editingApiKey) return;
    const { id, description: desc, is_active,
      allow_sales_header, allow_sales_line, allow_payment, allow_customer,
      allow_supplier, allow_supplier_product, allow_brand, allow_product,
      allow_zk_attendance, allow_salla_transaction, allow_crm, allow_bank_treasury, allow_purple_transaction } = editingApiKey;

    if (!desc?.trim()) {
      toast({ title: "Error", description: "Description is required", variant: "destructive" });
      return;
    }

    const { error } = await supabase
      .from("api_keys")
      .update({
        description: desc.trim(),
        is_active,
        allow_sales_header, allow_sales_line, allow_payment, allow_customer,
        allow_supplier, allow_supplier_product, allow_brand, allow_product,
        allow_zk_attendance, allow_salla_transaction, allow_crm, allow_bank_treasury, allow_purple_transaction,
      })
      .eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to update API key", variant: "destructive" });
      return;
    }

    toast({ title: "Success", description: "API key updated successfully" });
    setEditingApiKey(null);
    loadApiKeys();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Copied to clipboard",
    });
  };

  const toggleSecretVisibility = async (secretType: string) => {
    if (visibleSecrets[secretType]) {
      setVisibleSecrets({ ...visibleSecrets, [secretType]: false });
      return;
    }

    // If we already have the values, just show them
    if (secretValues[secretType]) {
      setVisibleSecrets({ ...visibleSecrets, [secretType]: true });
      return;
    }

    // Fetch the secrets from the edge function
    setLoadingSecrets({ ...loadingSecrets, [secretType]: true });
    try {
      const { data, error } = await supabase.functions.invoke("get-system-secrets", {
        body: { secretType },
      });

      if (error) throw error;

      setSecretValues({ ...secretValues, [secretType]: data.secrets });
      setVisibleSecrets({ ...visibleSecrets, [secretType]: true });
    } catch (error) {
      console.error("Error fetching secrets:", error);
      toast({
        title: "Error",
        description: "Failed to fetch secret values",
        variant: "destructive",
      });
    } finally {
      setLoadingSecrets({ ...loadingSecrets, [secretType]: false });
    }
  };

  const renderSecretValues = (secretType: string) => {
    if (!visibleSecrets[secretType] || !secretValues[secretType]) return null;
    
    const secrets = secretValues[secretType];
    return (
      <div className="mt-4 p-3 bg-muted/50 rounded-lg border space-y-2">
        <h5 className="font-medium text-sm text-muted-foreground mb-2">Secret Values:</h5>
        {Object.entries(secrets).map(([key, value]) => (
          <div key={key} className="flex items-center gap-2">
            <code className="text-xs font-semibold text-primary">{key}:</code>
            <code className="text-xs bg-background px-2 py-1 rounded font-mono flex-1 break-all" dir="ltr">
              {value}
            </code>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(value)}
              className="h-6 w-6 p-0"
            >
              <Copy className="h-3 w-3" />
            </Button>
          </div>
        ))}
      </div>
    );
  };

  const configurations: ConfigItem[] = [
    {
      name: "VAPID Keys",
      description: "Web Push notification keys for browser push notifications. VAPID (Voluntary Application Server Identification) keys authenticate your server when sending push notifications.",
      usedIn: ["send-push-notification", "Frontend push subscription"],
      icon: Bell,
      category: "Push Notifications",
      secretType: "vapid"
    },
    {
      name: "ODOO API Configuration",
      description: "Odoo ERP system integration credentials. Used to sync customers and products between your app and Odoo ERP system.",
      usedIn: ["sync-customer-to-odoo", "sync-product-to-odoo"],
      icon: Link2,
      category: "External Integration",
      secretType: "odoo"
    },
    {
      name: "SMTP Configuration",
      description: "SMTP server credentials for sending email notifications. Used for ticket notifications and user communications.",
      usedIn: ["send-ticket-notification"],
      icon: Mail,
      category: "Email Services",
      secretType: "smtp"
    },
    {
      name: "Resend API Key",
      description: "Resend email service API key for transactional emails. Alternative email delivery service with better deliverability.",
      usedIn: ["send-ticket-notification (alternative)"],
      icon: Mail,
      category: "Email Services",
      secretType: "resend"
    },
    {
      name: "Supabase Configuration",
      description: "Auto-configured Lovable Cloud credentials. These are automatically managed and include database URL, service role key, and anon key.",
      usedIn: ["All edge functions", "Frontend authentication", "Database operations"],
      icon: Database,
      category: "Backend Infrastructure",
      secretType: "supabase"
    },
    {
      name: "Twilio WhatsApp Configuration",
      description: "Twilio API credentials for WhatsApp messaging. Used for sending and receiving WhatsApp messages through the Twilio Sandbox.",
      usedIn: ["twilio-webhook", "send-whatsapp-message"],
      icon: MessageCircle,
      category: "Messaging Services",
      secretType: "twilio"
    },
    {
      name: "Cloudinary Configuration",
      description: "Cloudinary media management credentials. Used for uploading and managing images and media files in the cloud.",
      usedIn: ["upload-to-cloudinary", "migrate-shift-images-to-cloudinary"],
      icon: Database,
      category: "Media Storage",
      secretType: "cloudinary"
    },
    {
      name: "CTO Email (cto@asuscards.com)",
      description: "CTO email account credentials. Used for sending emails from the CTO account.",
      usedIn: ["Email sending", "SMTP/IMAP access"],
      icon: Mail,
      category: "Email Services",
      secretType: "cto_email"
    }
  ];

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">System Configuration</h1>
          <p className="text-muted-foreground">
            Security keys and API configurations used across the application
          </p>
        </div>
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Security Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Secret values are securely stored and encrypted in the backend. 
            As an admin, you can click the "Show" button on each configuration card 
            to reveal the stored secret values. Handle these values with care.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Link2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">KOON API Key</CardTitle>
                <Badge variant="outline" className="mt-2">External Integration</Badge>
              </div>
            </div>
            <Badge variant={koonKeyConfigured ? "secondary" : "outline"}>
              {loadingKoonKey ? "Checking..." : `${koonEnv === "production" ? "Production" : "Test"}${koonKeyConfigured ? "" : " (default connection)"}`}
            </Badge>
          </div>
          <CardDescription>
            Save Test and Production keys, then switch which one is used. All six KOON APIs, Backfill and retries read the active key on every send.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4">
            <div>
              <p className="font-medium">Active environment</p>
              <p className="text-sm text-muted-foreground">All KOON sends use the {koonEnv === "production" ? "Production" : "Test"} key.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={koonEnv === "test" ? "font-semibold" : "text-muted-foreground"}>Test</span>
              <Switch
                checked={koonEnv === "production"}
                disabled={savingKoonKey || loadingKoonKey}
                onCheckedChange={(checked) => saveKoonSettings(checked ? "production" : "test")}
                aria-label="Switch KOON between Test and Production"
              />
              <span className={koonEnv === "production" ? "font-semibold" : "text-muted-foreground"}>Production</span>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {(["test", "production"] as const).map((env) => (
              <div key={env} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{env === "test" ? "Test" : "Production"} key</span>
                  {koonEnv === env && <Badge>Active</Badge>}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <p className="font-mono text-sm break-all flex-1" dir="ltr">
                    {loadingKoonKey ? "Checking..." : koonKeys[env].configured ? `Saved: ${revealedKoon[env] ?? koonKeys[env].masked}` : "Not saved"}
                  </p>
                  {koonKeys[env].configured && (
                    <>
                      <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onClick={() => toggleRevealKoon(env)}
                        aria-label={revealedKoon[env] ? "Hide API key" : "Show API key"}>
                        {revealedKoon[env] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                      {revealedKoon[env] && (
                        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" aria-label="Copy API key"
                          onClick={() => { navigator.clipboard.writeText(revealedKoon[env]!); toast({ title: "Copied" }); }}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
            <div className="space-y-2">
              <Label>Key for</Label>
              <div className="flex gap-2">
                {(["test", "production"] as const).map((env) => (
                  <Button key={env} type="button" size="sm" variant={koonEditEnv === env ? "default" : "outline"} onClick={() => setKoonEditEnv(env)}>
                    {env === "test" ? "Test" : "Production"}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex-1 space-y-2 relative">
              <Label htmlFor="koon-api-key">New {koonEditEnv === "test" ? "Test" : "Production"} API Key</Label>
              <Input
                id="koon-api-key"
                type={showKoonInput ? "text" : "password"}
                dir="ltr"
                autoComplete="new-password"
                placeholder={`Enter ${koonEditEnv === "test" ? "Test" : "Production"} API key`}
                value={koonApiKey}
                onChange={(event) => setKoonApiKey(event.target.value)}
                disabled={savingKoonKey || loadingKoonKey}
                className="pr-10"
              />
              <Button type="button" size="icon" variant="ghost" className="absolute right-0 bottom-0 h-10 w-10"
                onClick={() => setShowKoonInput((v) => !v)} aria-label={showKoonInput ? "Hide typed key" : "Show typed key"}>
                {showKoonInput ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            <Button onClick={handleSaveKoonApiKey} disabled={savingKoonKey || loadingKoonKey || !koonApiKey.trim()} className="gap-2">
              {savingKoonKey ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {savingKoonKey ? "Saving..." : "Save & Use Key"}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Saved keys show the last 4 characters; use the eye icon to show the full key. Saving a key makes its environment active. Production never falls back to the Test key.
          </p>
          {koonKeyUpdatedAt && (
            <p className="text-xs text-muted-foreground">
              Last updated: {new Date(koonKeyUpdatedAt).toLocaleString()}
            </p>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {configurations.map((config, index) => {
          const Icon = config.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{config.name}</CardTitle>
                      <Badge variant="outline" className="mt-2">
                        {config.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {config.secretType && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleSecretVisibility(config.secretType!)}
                        disabled={loadingSecrets[config.secretType]}
                        className="gap-2"
                      >
                        {loadingSecrets[config.secretType] ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : visibleSecrets[config.secretType] ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                        {visibleSecrets[config.secretType] ? "Hide" : "Show"}
                      </Button>
                    )}
                    <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                      Configured
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{config.description}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-sm mb-2">Used In</h4>
                  <div className="flex flex-wrap gap-2">
                    {config.usedIn.map((usage, idx) => (
                      <Badge key={idx} variant="outline" className="font-mono text-xs">
                        {usage}
                      </Badge>
                    ))}
                  </div>
                </div>

                {config.secretType && renderSecretValues(config.secretType)}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-lg">Configuration Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            To update or modify these configurations, contact your system administrator or 
            update the secrets through the backend configuration panel. Changes to secrets 
            require edge function redeployment to take effect.
          </p>
        </CardContent>
      </Card>

      {/* API Key Management Section */}
      <div className="space-y-6 mt-8">
        <div className="flex items-center gap-3">
          <Key className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">API Key Management</h2>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Generate New API Key</CardTitle>
            <CardDescription>
              Create an API key with specific endpoint permissions for E-Commerce integration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="e.g., Salla E-Commerce Integration"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="max-w-md"
              />
            </div>

            <div className="space-y-2">
              <Label>API Endpoint Permissions</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 border rounded-lg">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sales_header"
                    checked={permissions.allow_sales_header}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_sales_header: checked as boolean })
                    }
                  />
                  <Label htmlFor="sales_header" className="cursor-pointer text-sm">
                    Sales Header
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sales_line"
                    checked={permissions.allow_sales_line}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_sales_line: checked as boolean })
                    }
                  />
                  <Label htmlFor="sales_line" className="cursor-pointer text-sm">
                    Sales Line
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="payment"
                    checked={permissions.allow_payment}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_payment: checked as boolean })
                    }
                  />
                  <Label htmlFor="payment" className="cursor-pointer text-sm">
                    Payment
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="customer"
                    checked={permissions.allow_customer}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_customer: checked as boolean })
                    }
                  />
                  <Label htmlFor="customer" className="cursor-pointer text-sm">
                    Customer
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="supplier"
                    checked={permissions.allow_supplier}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_supplier: checked as boolean })
                    }
                  />
                  <Label htmlFor="supplier" className="cursor-pointer text-sm">
                    Supplier
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="supplier_product"
                    checked={permissions.allow_supplier_product}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_supplier_product: checked as boolean })
                    }
                  />
                  <Label htmlFor="supplier_product" className="cursor-pointer text-sm">
                    Supplier Product
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="brand"
                    checked={permissions.allow_brand}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_brand: checked as boolean })
                    }
                  />
                  <Label htmlFor="brand" className="cursor-pointer text-sm">
                    Brand
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="product"
                    checked={permissions.allow_product}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_product: checked as boolean })
                    }
                  />
                  <Label htmlFor="product" className="cursor-pointer text-sm">
                    Product
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="zk_attendance"
                    checked={permissions.allow_zk_attendance}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_zk_attendance: checked as boolean })
                    }
                  />
                  <Label htmlFor="zk_attendance" className="cursor-pointer text-sm">
                    ZK Attendance
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="salla_transaction"
                    checked={permissions.allow_salla_transaction}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_salla_transaction: checked as boolean })
                    }
                  />
                  <Label htmlFor="salla_transaction" className="cursor-pointer text-sm">
                    Salla Transaction
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="crm"
                    checked={permissions.allow_crm}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_crm: checked as boolean })
                    }
                  />
                  <Label htmlFor="crm" className="cursor-pointer text-sm">
                    CRM
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="bank_treasury"
                    checked={permissions.allow_bank_treasury}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_bank_treasury: checked as boolean })
                    }
                  />
                  <Label htmlFor="bank_treasury" className="cursor-pointer text-sm">
                    Banks &amp; Treasury
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="purple_transaction"
                    checked={permissions.allow_purple_transaction}
                    onCheckedChange={(checked) =>
                      setPermissions({ ...permissions, allow_purple_transaction: checked as boolean })
                    }
                  />
                  <Label htmlFor="purple_transaction" className="cursor-pointer text-sm">
                    Purple Transaction
                  </Label>
                </div>
              </div>
            </div>


            <Button onClick={handleCreateApiKey} className="gap-2">
              <Plus className="h-4 w-4" />
              Generate API Key
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Generated API Keys</CardTitle>
            <CardDescription>
              Manage your API keys and their permissions
            </CardDescription>
          </CardHeader>
          <CardContent>
            {apiKeys.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Key className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No API keys generated yet</p>
                <p className="text-sm">Create your first API key to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {apiKeys.map((key) => (
                  <div key={key.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium">{key.description}</h3>
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              key.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {key.is_active ? "Active" : "Inactive"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                            {key.api_key}
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(key.api_key)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEditApiKey(key)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteApiKey(key.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                      {key.allow_sales_header && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Sales Header</span>
                      )}
                      {key.allow_sales_line && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Sales Line</span>
                      )}
                      {key.allow_payment && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Payment</span>
                      )}
                      {key.allow_customer && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Customer</span>
                      )}
                      {key.allow_supplier && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Supplier</span>
                      )}
                      {key.allow_supplier_product && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Supplier Product</span>
                      )}
                      {key.allow_brand && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Brand</span>
                      )}
                      {key.allow_product && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Product</span>
                      )}
                      {key.allow_zk_attendance && (
                        <span className="bg-primary/10 px-2 py-1 rounded">ZK Attendance</span>
                      )}
                      {key.allow_salla_transaction && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Salla Transaction</span>
                      )}
                      {key.allow_crm && (
                        <span className="bg-primary/10 px-2 py-1 rounded">CRM</span>
                      )}
                      {key.allow_bank_treasury && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Banks &amp; Treasury</span>
                      )}
                      {key.allow_purple_transaction && (
                        <span className="bg-primary/10 px-2 py-1 rounded">Purple Transaction</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Created: {new Date(key.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Dialog open={!!editingApiKey} onOpenChange={(open) => !open && setEditingApiKey(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit API Key</DialogTitle>
              <DialogDescription>
                Update the description, status, and endpoint permissions for this API key.
              </DialogDescription>
            </DialogHeader>
            {editingApiKey && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>API Key</Label>
                  <code className="block text-xs bg-muted px-2 py-2 rounded font-mono break-all">
                    {editingApiKey.api_key}
                  </code>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-description">Description</Label>
                  <Input
                    id="edit-description"
                    value={editingApiKey.description}
                    onChange={(e) => setEditingApiKey({ ...editingApiKey, description: e.target.value })}
                  />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <Label>Active</Label>
                    <p className="text-xs text-muted-foreground">Inactive keys are rejected by all API endpoints.</p>
                  </div>
                  <Switch
                    checked={editingApiKey.is_active}
                    onCheckedChange={(v) => setEditingApiKey({ ...editingApiKey, is_active: v })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>API Endpoint Permissions</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {([
                      ["allow_sales_header", "Sales Header"],
                      ["allow_sales_line", "Sales Line"],
                      ["allow_payment", "Payment"],
                      ["allow_customer", "Customer"],
                      ["allow_supplier", "Supplier"],
                      ["allow_supplier_product", "Supplier Product"],
                      ["allow_brand", "Brand"],
                      ["allow_product", "Product"],
                      ["allow_zk_attendance", "ZK Attendance"],
                      ["allow_salla_transaction", "Salla Transaction"],
                      ["allow_crm", "CRM"],
                      ["allow_bank_treasury", "Banks & Treasury"],
                      ["allow_purple_transaction", "Purple Transaction"],
                    ] as const).map(([field, label]) => (
                      <div key={field} className="flex items-center gap-2">
                        <Checkbox
                          id={`edit-${field}`}
                          checked={Boolean(editingApiKey[field as keyof ApiKey])}
                          onCheckedChange={(checked) =>
                            setEditingApiKey({ ...editingApiKey, [field]: Boolean(checked) } as ApiKey)
                          }
                        />
                        <Label htmlFor={`edit-${field}`} className="cursor-pointer">{label}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingApiKey(null)}>Cancel</Button>
              <Button onClick={handleUpdateApiKey}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* WhatsApp Configuration Section */}
      <div className="space-y-6 mt-8">
        <div className="flex items-center gap-3">
          <MessageCircle className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">WhatsApp Configuration</h2>
        </div>

        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Twilio Webhook URLs</CardTitle>
            <CardDescription>
              Copy these URLs to your Twilio WhatsApp Sandbox Configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>When a message comes in (POST)</Label>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm bg-muted px-3 py-2 rounded font-mono break-all" dir="ltr">
                  https://ysqqnkbgkrjoxrzlejxy.supabase.co/functions/v1/twilio-webhook
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText("https://ysqqnkbgkrjoxrzlejxy.supabase.co/functions/v1/twilio-webhook");
                    toast({ title: "Copied", description: "POST webhook URL copied to clipboard" });
                  }}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Method: POST - Use this URL in Twilio's "When a message comes in" field
              </p>
            </div>

            <div className="space-y-2">
              <Label>Status Callback URL (GET)</Label>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm bg-muted px-3 py-2 rounded font-mono break-all" dir="ltr">
                  https://ysqqnkbgkrjoxrzlejxy.supabase.co/functions/v1/twilio-webhook
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText("https://ysqqnkbgkrjoxrzlejxy.supabase.co/functions/v1/twilio-webhook");
                    toast({ title: "Copied", description: "GET callback URL copied to clipboard" });
                  }}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Method: GET - Use this URL in Twilio's "Status callback URL" field
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Twilio WhatsApp Sandbox Settings</CardTitle>
            <CardDescription>
              Store your Twilio WhatsApp sandbox settings for reference
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="whatsapp_mobile">Sandbox Mobile Number</Label>
              <Input
                id="whatsapp_mobile"
                placeholder="e.g., +14155238886"
                value={whatsappConfig.mobile_number}
                onChange={(e) =>
                  setWhatsappConfig({ ...whatsappConfig, mobile_number: e.target.value })
                }
                className="max-w-md"
                dir="ltr"
              />
              <p className="text-xs text-muted-foreground">
                Your Twilio WhatsApp sandbox number (e.g., +14155238886)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="webhook_url">Webhook URL (Reference)</Label>
              <Input
                id="webhook_url"
                placeholder="Webhook URL configured in Twilio"
                value={whatsappConfig.webhook_url}
                onChange={(e) =>
                  setWhatsappConfig({ ...whatsappConfig, webhook_url: e.target.value })
                }
                dir="ltr"
              />
              <p className="text-xs text-muted-foreground">
                Store the webhook URL for reference
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status_callback_url">Status Callback URL (Reference)</Label>
              <Input
                id="status_callback_url"
                placeholder="Status callback URL configured in Twilio"
                value={whatsappConfig.status_callback_url}
                onChange={(e) =>
                  setWhatsappConfig({ ...whatsappConfig, status_callback_url: e.target.value })
                }
                dir="ltr"
              />
              <p className="text-xs text-muted-foreground">
                Store the status callback URL for reference
              </p>
            </div>

            <Button onClick={handleSaveWhatsappConfig} disabled={savingWhatsapp} className="gap-2">
              <Save className="h-4 w-4" />
              {savingWhatsapp ? "Saving..." : "Save Configuration"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Session Timeout Configuration Section */}
      <div className="space-y-6 mt-8">
        <div className="flex items-center gap-3">
          <Clock className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">Session Timeout Configuration</h2>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Idle Session Timeout</CardTitle>
            <CardDescription>
              Configure automatic logout after user inactivity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="idle_timeout_enabled"
                checked={idleTimeoutConfig.enabled}
                onCheckedChange={(checked) =>
                  setIdleTimeoutConfig({ ...idleTimeoutConfig, enabled: checked as boolean })
                }
              />
              <Label htmlFor="idle_timeout_enabled" className="cursor-pointer">
                 Enable automatic logout after idle session (3 hours)
              </Label>
            </div>
            <p className="text-sm text-muted-foreground">
               When enabled, users will be automatically logged out after 3 hours of inactivity. 
              A warning notification will appear 2 minutes before logout.
            </p>

            <Button onClick={handleSaveIdleTimeoutConfig} disabled={savingIdleTimeout} className="gap-2">
              <Save className="h-4 w-4" />
              {savingIdleTimeout ? "Saving..." : "Save Configuration"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SystemConfig;
