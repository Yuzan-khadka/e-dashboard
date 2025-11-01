const SearchProduct = ({handleSearch: handleChange, searchKey=searchKey}) => {

    return ( 
           <div className="search-div">
            <input className="search" type="text" placeholder="Search........" value={searchKey} name="search" onChange={handleChange} />
         </div>
     );
}
 
export default SearchProduct;