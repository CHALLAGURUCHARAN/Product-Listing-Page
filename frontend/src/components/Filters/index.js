import './index.css'
const Filters=()=>{    
    return(
        <div className="filters-container">
            <input type="checkbox"/>
            <label>Customize</label>
            <hr/>
            <div>
                <h4>Ideal For</h4>
               <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
            <div>
                <h4>Occasion</h4>
                <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
            <div>
                <h4>work</h4>
                <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
            <div>
                <h4>fabric</h4>
                <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
            <div>
                <h4>Segment</h4>
                <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
            <div>
                <h4>Suitable for</h4>
                <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
            <div>
                <h4>Raw materials</h4>
                <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
            <div>
                <h4>patterns</h4>
                <select>
                    <option value="">All</option>
                    <option value="Men">Men</option>
                    <option value="womens">womens</option>
                    <option value="baby">kids</option>
                </select>
            </div>
        </div>
    )
}
export default Filters