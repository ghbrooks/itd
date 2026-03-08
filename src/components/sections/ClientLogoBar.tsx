interface ClientLogoBarProps {
  heading?: string;
}

const clients = [
  'British Airways',
  'Clifford Chance',
  'Dentons',
  'Gilead',
  'PepsiCo',
  'Reed Smith',
  'Norgine',
  'Osborne Clarke',
  'Baker McKenzie',
  'World Bank',
  'Hilton',
  'SSE',
];

export function ClientLogoBar({ heading = 'Trusted by leading organisations worldwide' }: ClientLogoBarProps) {
  return (
    <section className="border-y border-gray-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4">
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-gray-400">
          {heading}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {clients.map((client) => (
            <span
              key={client}
              className="text-sm font-semibold text-gray-300 transition-colors hover:text-gray-500"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
