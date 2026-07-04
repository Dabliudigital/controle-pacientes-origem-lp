export function Footer() {
  return (
    <footer className="border-t border-card-line bg-bg-alt px-6 py-8 text-center sm:px-10">
      <p className="text-xs text-text-muted">
        © {new Date().getFullYear()} Dabliu Digital. Todos os direitos reservados.
      </p>
    </footer>
  );
}
