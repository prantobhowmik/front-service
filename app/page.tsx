import Image from "next/image";
import Chat from "./components/Chat";


export default function Home() {
  return (
    <main className="w-screen h-screen flex items-center justify-center">
      <div className="flex items-center justify-center w-full h-full">
        <Chat />
      </div>
    </main>
  );
}
