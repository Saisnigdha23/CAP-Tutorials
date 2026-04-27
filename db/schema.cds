namespace bookshop;


entity Books {
   key  ID: Integer;
        Title: String;
        Price: Integer
}

entity Authors {
   key  Title  : String;
        Author : String;

}

