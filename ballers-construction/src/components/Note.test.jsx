import React from "react"
import { test, expect } from 'vitest'
import { render } from "@testing-library/react"
import Note from "./Note.jsx"

test(" renders content ", ()=>{
    const note = {
        cont: "This is a test",
        important: true
    }

    const component = render(<Note note={note} />)

    console.log(component)
})
