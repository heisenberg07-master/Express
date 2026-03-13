export default function login() {
    return 
        `
        <Form action="/submit" method="POST">
            <h1>Login Page</h1>
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Login</button>
            <a href="/">Go to Home Page</a>
        </Form>
        `
}