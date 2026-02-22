import React from "react";
// imports React library (not always needed in newer Next.js but good practice)

import CreatePost from "@/app/components/CreatePost";
// imports the CreatePost component so you can use it in this page

import { db } from "@/firebase";
// imports the Firestore database connection from your firebase.js file

import { collection, getDocs } from "firebase/firestore";
// collection - used to reference a Firestore collection (like a table)
// getDocs - used to fetch all documents from that collection

export default async function Page({ params }) {
// async function so we can use await inside it
// Page is a server component that runs on the server

  const { docs } = await getDocs(collection(db, "posts"))
  // collection(db, "posts") - points to the "posts" collection in Firestore
  // getDocs() - fetches all documents from that collection
  // await - waits for Firestore to return the data
  // { docs } - destructures the docs array out of the result

  console.log(docs)
  // logs the array of documents in the VS Code terminal (not browser)
  // each item is a QueryDocumentSnapshot wrapping your actual data

return (
  <div>
    <div>
      <CreatePost />
      {/* renders the CreatePost form component */}
    </div>

    <ul>
      {docs.map(p => <li key={p.id}>{p.data().post}</li>)}
      {/* docs.map() - loops through every document in the array */}
      {/* p - represents each individual document */}
      {/* key={p.id} - unique Firestore document ID used by React to track list items */}
      {/* p.data() - unwraps the Firestore wrapper to get your actual data */}
      {/* .post - gets the "post" field from your data */}
    </ul>
  </div>
);
}