import QRCode from "qrcode";

/**
 * QR code rendered on the server as inline SVG (no client JavaScript).
 * Error correction "M" survives small print damage and stays easy to scan.
 */
export async function QrCode({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  const svg = await QRCode.toString(value, { type: "svg", errorCorrectionLevel: "M", margin: 1, color: { dark: "#072538", light: "#ffffff" } });
  return <div role="img" aria-label={label} className={`[&>svg]:h-full [&>svg]:w-full ${className}`} dangerouslySetInnerHTML={{ __html: svg }} />;
}
