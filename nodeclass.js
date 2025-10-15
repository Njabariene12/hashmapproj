class Node{
    load = 0.75;
    capacity = 16;
    store = {};
    constructor() {
        this.table = new Array(this.capacity);
    }
    
    hash(key) {
        let hashCode = 0;
            
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i))%this.capacity;
        }

        return hashCode;
    }
    //Creat a key value pair in the map or update an existing one
    set(key, value) {
        const index = this.hash(key);

        // Check if the key already exists
        if (this.table[index] !== undefined) {
            console.log("Key", key, "already exists with value:", this.table[index]);
            console.log("Updating", key, "to new value:", value);
        } else {
            console.log("Storing", key, "at index", index, "with value:", value);
        }

        // Assign the new value
       

        this.table[index] = value;
        console.log(this.table);
        
        return this.table;
    }
    //Check if a key exists and return its value in the map
    get(key){
        const index = this.hash(key);
        if(this.table[index] !== undefined){
            console.log("The value for", key, "is", this.table[index]);
            return this.table[index];
    }else{
        console.log("The key does not exist");
    }return null;
    }

    //Check if a key exists in the map
    has(key){
        const index = this.hash(key);
        if(this.table[index]){
            console.log("true");
            return true;
    }else{
        console.log("false");
    }return false;
    }


    //Remove a key from the map
    remove(key){
        const index = this.hash(key);
        if(this.table[index]){
            this.table.pop(index);
            console.log("removed", key)
            return this.table;
        }
        
    }
    //Print the current map/table
    logTable() {
        console.log("Current map/table:");
        for (let i = 0; i < this.table.length; i++) {
            if (this.table[i] !== undefined) {
                console.log(`Index ${i}: ${this.table[i]}`);
            }
        }
    }
    //Get the number of keys in the map
    length(){
        let count = 0;
        for(let i = 0 ; i <this.table.length; i++){
            if (this.table[i] !== undefined){
                count++;
            }           
        }
        console.log("the length is", count);
    }

    //Get all the keys in the map in an array

    keys(){
        let keysarr = [];
        for(let i = 0; i < this.table.length; i++){
            if(this.table[i] !== undefined){
                keysarr.push(i);
                
        }
        }
        console.log("the keys are", keysarr);
        return keysarr;           
    }

    //REturn an array containing all the values
    values(){
        let valuesarr = [];
        for(let i=0; i<this.table.length; i++){
            if(this.table[i] !== undefined){
                valuesarr.push(this.table[i]);
            }
        }
        console.log("the values are", valuesarr);
        return valuesarr;
    }

    //Returns an array with all key-value pairs in the map
    entries(){
        let entriesarr = [];
        for(let i=0; i<this.table.length; i++){
            if(this.table[i] !== undefined){
                entriesarr.push([i, this.table[i]]);
            }
        }
        console.log("the entries are", entriesarr);
        return entriesarr;
    }

    //Removes all entries in the hash map

    clear(){
        this.table = new Array(this.capacity);
        console.log("cleared", this.table);
        return this.table;
    }

    
}
export { Node };