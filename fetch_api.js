// TODO: Store the API's base URL in a constant
const base_URL = "https://matthew-dean-brown.github.io/lifechoices_api/"

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(`${base_URL}/books`)
.then((res) => {
  if (!res.ok) {
    throw new Error("Failed to fetch books")
  } 
  return res.json()
})
.then((books) => {
  console.log("All books.then:", books);
})
.catch((error) => {
  console.log("Sorry, something went wrong:", error);
})

// TODO: Rewrite the same request as an asy"nc function using async/await
async function getAllBooks(){
  try {
    const res = await fetch(`${base_URL}/books`);
    if (!res.ok) {
      throw new Error("Failed to fetch books")
    }
    const books = await res.json()
    console.log("All books (async/await):", books);
  }
  catch(error){
    console.log("Sorry, could not fetch books:", error);
  }
}
getAllBooks();

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function getSingleBook(id) {
  try {
    const res = await fetch(`${base_URL}/books/${id}`);
    if (!res.ok) {
      throw new Error(`Book with id ${id} was not found`)
    }
    const books = await res.json()
    console.log(`Book title: ${books.title} Year: ${books.year}`);
  }
  catch(error){
    console.log("Error fetching book:", error);
  }
}
getSingleBook(4);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
getSingleBook(999)

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
    try {
        const [authorsResponse, membersResponse] = await Promise.all([
            fetch(`${API_URL}/authors`),
            fetch(`${API_URL}/members`)
        ]);

        if (!authorsResponse.ok || !membersResponse.ok) {
            throw new Error("Failed to fetch authors or members");
        }

        const authors = await authorsResponse.json();
        const members = await membersResponse.json();

        console.log("All Authors:", authors);
        console.log("All Members:", members);

    } catch (error) {
        console.log("Sorry, could not retrieve authors and members:", error.message);
    }
}
getAuthorsAndMembers();
