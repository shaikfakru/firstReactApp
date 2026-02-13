function Multimedia() {
    return (
        <div className="multimedia">
        <h1>Multimedia</h1>
        <video width="320" height="240" controls>
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4"/>
            Your browser does not support the video tag.
        </video>
        <audio controls>
            <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg"/>
            Your browser does not support the audio element.
        </audio>
        </div>
    );
}

export default Multimedia;