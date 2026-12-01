export function DisclosureNote({ id }: { id?: string }) {
  return (
    <p id={id} className="text-sm leading-6 text-white/80">
      <span className="font-semibold text-white">
        As an Amazon Associate I earn from qualifying purchases.
      </span>{" "}
      Prices change fast, deals this good don't last. Accurate as of the time checked.
    </p>
  );
}
