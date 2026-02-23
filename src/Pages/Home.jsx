import Clientrewiew from "../Components/HOME-/Clientrewiew";
import Emergency from "../Components/HOME-/Emergency";
import Front from "../Components/HOME-/Front";
import Getstarted from "../Components/HOME-/Getstarted";
import Recentproject from "../Components/HOME-/Recentproject";
import Service from "../Components/HOME-/Service";
import Whoareyou from "../Components/HOME-/Whoareyou";


function Home() {
    return (
        <>
            <Front/>
            <Service/>
            <Whoareyou/>
            <Recentproject/>
            <Emergency/>
            <Clientrewiew/>
            <Getstarted/>
        </>
    )
}

export default Home;
