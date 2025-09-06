// Class-based component to fetch and display first 5 records
import React, { Component } from 'react';

class PostsClass extends Component {
    state = {
        posts: []
    };

    componentDidMount() {
        fetch('https://jsonplaceholder.typicode.com/posts/')
            .then(response => response.json())
            .then(data => this.setState({ posts: data.slice(0, 5) }));
    }

    render() {
        return (
            <div>
                <h1>First 5 Posts</h1>
                <ul>
                    {this.state.posts.map(post => (
                        <li key={post.id}>{post.title}</li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default PostsClass;
