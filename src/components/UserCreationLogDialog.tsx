import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { AlertTriangle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { describeUserCreationSource } from "@/lib/userCreationLog";

interface Props {
  userId: string | null;
  userName: string;
  onClose: () => void;
}

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid grid-cols-[110px_1fr] gap-3 py-2 border-b last:border-b-0 text-sm">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="font-medium break-words min-w-0">{children}</dd>
  </div>
);

export const UserCreationLogDialog = ({ userId, userName, onClose }: Props) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["user-creation-log", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_creation_logs")
        .select("email, source, channel, created_by_name, ip_address, user_agent, created_at")
        .eq("user_id", userId!)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const source = describeUserCreationSource(data?.source);

  return (
    <Dialog open={!!userId} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Creation Log</DialogTitle>
          <DialogDescription>{userName}</DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <p className="text-sm text-destructive">Could not load the creation log.</p>
        ) : !data ? (
          <p className="text-sm text-muted-foreground">No creation log was found for this user.</p>
        ) : (
          <div className="space-y-3">
            <dl>
              <Row label="Created from">
                <Badge variant={source.outsideApp ? "destructive" : "secondary"}>{source.label}</Badge>
                <p className="mt-1 text-xs font-normal text-muted-foreground">{source.description}</p>
              </Row>
              <Row label="Created by">
                {data.created_by_name || (data.source === "app" || data.source === "guest_invite" ? "Not recorded" : "No Edara user")}
              </Row>
              <Row label="Created at">{format(new Date(data.created_at), "dd/MM/yyyy HH:mm:ss")}</Row>
              <Row label="IP address">{data.ip_address || "Not recorded"}</Row>
              <Row label="Email">{data.email || "-"}</Row>
              {data.user_agent && <Row label="Device">{data.user_agent}</Row>}
            </dl>
            {source.outsideApp && (
              <div className="flex gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>This account was not created by an Edara administrator.</span>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
