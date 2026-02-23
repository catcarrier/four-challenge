function getUpperCasedList(list /* assume String array */){
    var result = [];
    list.forEach(
        function(e) {
            result.push(e.toUpperCase());
        }
    );
    return result;
}