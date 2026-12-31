import { Input } from "@/components/ui/input";
import { groups } from "./products/catalog";

export function EnquiryFields({interest = ""}: {interest?: string}) {
  return <>
    <label>Full name<Input name="name" autoComplete="name" placeholder="Your name" required maxLength={100}/></label>
    <label>Email address<Input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254}/></label>
    <label>Phone <span>(optional)</span><Input name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength={24}/></label>
    <label>Interested in
      <select key={interest} name="material" defaultValue={interest || "Help me choose"}>
        {interest && <option>{interest}</option>}
        <option>Help me choose</option>
        {groups.map(({heading}) => <option key={heading}>{heading}</option>)}
      </select>
    </label>
  </>;
}

export function enquiryData(form: HTMLFormElement, consultation = false) {
  const data = new FormData(form);
  const prefix = consultation ? "Free consultation · " : "";
  data.set("project", prefix + data.get("material") + " · Phone: " + (data.get("phone") || "Not provided"));
  return data;
}
