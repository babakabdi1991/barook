import translation from "@/todo/translation";

export default function Header() {
  return (
    <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
      {translation.toDo}
    </h1>
  );
}
