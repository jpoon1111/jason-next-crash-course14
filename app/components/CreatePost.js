import { db } from "@/firebase";
// imports your Firestore database connection from firebase.js

import { collection, addDoc } from "firebase/firestore";
// collection - references a Firestore collection
// addDoc - adds a new document to Firestore

import { revalidatePath } from "next/cache";
// revalidatePath - tells Next.js to refresh a specific page
// after new data is added, so the page shows the latest posts

export default function CreatePost(){
// regular component, no "use client" needed
// because we're using a server action for form handling

    async function addPost(formData) {
    // async function that runs when the form is submitted
    // formData automatically collects all form input values

        "use server"
        // marks this function as a Server Action
        // means this function runs on the SERVER, not the browser

        const post = formData.get("post")
        // gets the value from the textarea with name="post"
        // formData.get("post") matches the name attribute on the textarea

        await addDoc(collection(db, "posts"), {
            post: post
        })
        // collection(db, "posts") - points to the "posts" collection in Firestore
        // addDoc - creates a new document in that collection
        // { post: post } - the data to save, field name is "post", value is what user typed
        // await - waits for Firestore to finish saving before moving on

        revalidatePath("/posts")
        // after saving, tells Next.js to refresh the /posts page
        // so the new post appears immediately without manually refreshing

    }

    return (
        <div>
            <h1 className="font-bold text-xl">Create Post</h1>
            {/* title of the form */}

            <form action={addPost}>
            {/* action={addPost} - runs addPost function when form is submitted */}
            {/* this is the Next.js 14+ way of handling forms using Server Actions */}

                <textarea 
                    name="post"
                    // name="post" is important - formData.get("post") uses this name
                    className="border border-black w-[400px] h-[80px] resize-none" 
                />
                <br/>
                <button className="p-3 bg-blue-600 text-white w-full">Post</button>
                {/* clicking this submits the form and triggers addPost */}
            </form>
        </div>
    )
}