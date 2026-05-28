import Image from "next/image";
import ButtonComponent from  "../component/buttonComponent";
import ButtonStateComponent from "../component/button-state-component";
// import NavigaionMenu from "../components/navigation-menu";
export default function Home() {
  return (
    <div className="text-center">
        <h1 className="text-blue text-5xl align-top">Wellcome Next Js</h1>
        <ButtonComponent name = "Hello" background="red"/>
        <ButtonComponent name = "Tak" background="blue"/>
        <ButtonComponent name = "Click Me" background="green"/>
          <ButtonStateComponent />

    </div>
  );
}
