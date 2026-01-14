import './globals.css'

export const metadata = {
    title: 'Next Wolf Studio',
    description: 'Dog studio creative portfolio with Three.js animations',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link
                    href="https://cdn.jsdelivr.net/npm/remixicon@4.7.0/fonts/remixicon.css"
                    rel="stylesheet"
                />
            </head>
            <body>{children}</body>
        </html>
    )
}
