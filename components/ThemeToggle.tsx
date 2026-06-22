type Props = {
  theme: boolean;
  setTheme: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function ThemeToggle({ theme, setTheme }: Props) {
  return (
    <button
      onClick={() => setTheme(!theme)}
      className="fixed top-5 right-5 border px-4 py-2 rounded cursor-pointer "
    >
      {theme ? "🌞" : "🌙"}
    </button>
  );
}
