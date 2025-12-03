import React from 'react'

export default function About(props) {

    // const [myStyle, setMyStyle] = useState({
    //     color: 'black',
    //     backgroundColor: 'white'
    // }) 
    let myStyle = {
        color: props.mode === 'dark' ? 'white' : '#042743',
        backgroundColor: props.mode === 'dark' ? 'rgb(36 74 104)' : 'white',
    }

    return (
        <div className="container" style={myStyle}>
            <h1 className='text-center'>about us</h1>
            <p className='text-center'>
                Welcome to Text Transform, a simple yet powerful tool designed to make text formatting faster, easier, and more efficient. Whether you're a student, writer, developer, or content creator, our goal is to provide you with a seamless way to enhance and clean your text with just one click.

At Text Transform, we believe that small tools can make a big difference. That’s why we built an intuitive, distraction-free interface that helps you convert, format, and optimize text instantly—no sign-up, no ads, no unnecessary complexity. Just clean text, transformed the way you want.

Our app provides a collection of smart utilities including case conversion, text cleanup, spacing fixes, word/character statistics, and more. Everything is designed to save your time and improve productivity, whether you're drafting an email, preparing code comments, or creating content for the web.

We continually improve and expand our features to make Text Transform a reliable companion for your daily writing tasks. Your feedback helps shape the tool, and we’re committed to keeping it fast, lightweight, and user-friendly.
            </p>

        </div>
    )
}
