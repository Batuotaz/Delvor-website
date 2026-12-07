import { permanentRedirect } from "next/navigation";

export default function FreeTrialRedirect() {
  permanentRedirect("/#free-audit");
}
