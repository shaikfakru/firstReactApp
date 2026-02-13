import './Styling/styles.css';
import Courses from './assignments/Courses.jsx';
import FunctionalComponent from './assignments/FunctionalComponent';
import Header from './assignments/Header';
import Footer from './assignments/Footer';
import { ListRendering } from './ListRendering/ListRendering.jsx';
import Multimedia from './Multimedia/Multimedia.jsx';

function App() {
    return (
        <div>
            {/* <FunctionalComponent />
            <Header />
            <Courses />
            <Footer /> */}
            {/* <ListRendering/> */}
            <Multimedia />
        </div>
    );
}

export default App;

/**
 * Default export
 * --------------
 * using default keyword
 * only one default export is allowed per file
 * 
 * 
 * Named export
 * -------------
 * using export keyword without default
 * multiple named exports are allowed per file
 * 
 * List Rendering
 * ---------------
 * Rendering means calling a function or component to display something on the screen.
 * -> mainly used to display dynamic data or lists of items.
 * ->
 * 
 * 
 * 
 * 
 * arr=[1,2,3,4,5]
 * arr.map((item)=>{
 * console.log(item*5)
 * })
 * 
 * 
 * 
 */

