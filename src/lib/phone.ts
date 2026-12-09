export type BranchPhone = {
  phone: string;
  phoneIntl: string;
  whatsapp: string;
};

export function normalizePhone(input: string): BranchPhone {
  const raw = (input || "").trim();
  const digits = raw.replace(/\D/g, "");

  if (!digits) {
    return { phone: raw, phoneIntl: "", whatsapp: "" };
  }

  let intl = "";
  let local = "";

  if (digits.startsWith("00")) {
    const rest = digits.slice(2);
    intl = `+${rest}`;
    local = rest.startsWith("966") ? `0${rest.slice(3)}` : rest;
  } else if (digits.startsWith("966")) {
    intl = `+${digits}`;
    local = `0${digits.slice(3)}`;
  } else if (digits.startsWith("0")) {
    local = digits;
    intl = `+966${digits.slice(1)}`;
  } else if (digits.length === 9) {
    local = `0${digits}`;
    intl = `+966${digits}`;
  } else {
    local = digits;
    intl = `+${digits}`;
  }

  return { phone: local || raw, phoneIntl: intl, whatsapp: intl.replace("+", "") };
}

export function formatPhoneDisplay(phone: string): string {
  const { phone: local } = normalizePhone(phone);
  if (/^0\d{9}$/.test(local)) {
    return `0${local.slice(1, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  return local;
}
