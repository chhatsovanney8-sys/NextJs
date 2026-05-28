
interface buttonStyle {
    name? : string;
    background : string;
}
export default function ButtonComponent({name = "Hello", background} : buttonStyle){
    return (
        <div>
            <button style={{backgroundColor : background}} 
                className="px-8 py-4 bg-blue-500">{name}</button>
        </div>
    )
}
