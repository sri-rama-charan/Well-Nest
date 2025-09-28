import React, { useState } from 'react';

const PeerSupportForum = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'Dealing with Exam Stress',
      content: 'I ve been struggling with exam anxiety lately. Any tips on how to manage this?',
      author: 'Anonymous Student',
      timestamp: '2 hours ago',
      replies: [
        {
          id: 1,
          content: 'Try breaking your study sessions into smaller chunks and take regular breaks. It helps me manage stress better.',
          author: 'Peer Mentor Sarah',
          timestamp: '1 hour ago',
          isMentor: true
        },
        {
          id: 2,
          content: 'I found that practicing mindfulness before studying helps a lot. Also, make sure you are getting enough sleep!',
          author: 'Anonymous Student',
          timestamp: '30 minutes ago'
        }
      ]
    },
    // Add more mock posts here
  ]);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [selectedPost, setSelectedPost] = useState(null);
  const [newReply, setNewReply] = useState('');

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;

    const post = {
      id: posts.length + 1,
      ...newPost,
      author: 'Anonymous Student',
      timestamp: 'Just now',
      replies: []
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '' });
  };

  const handleCreateReply = (postId) => {
    if (!newReply.trim()) return;

    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          replies: [
            ...post.replies,
            {
              id: post.replies.length + 1,
              content: newReply,
              author: 'Anonymous Student',
              timestamp: 'Just now',
              isMentor: false
            }
          ]
        };
      }
      return post;
    });

    setPosts(updatedPosts);
    setNewReply('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Peer Support Forum</h2>

      {/* Create New Post */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Share Your Thoughts</h3>
        <form onSubmit={handleCreatePost}>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Post Title"
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <textarea
              placeholder="What's on your mind?"
              value={newPost.content}
              onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 min-h-[100px]"
              required
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Post Anonymously
            </button>
          </div>
        </form>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-lg shadow-md">
            {/* Post Header */}
            <div className="p-6 border-b">
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p className="text-gray-700 mb-4">{post.content}</p>
              <div className="flex justify-between text-sm text-gray-500">
                <span>{post.author}</span>
                <span>{post.timestamp}</span>
              </div>
            </div>

            {/* Replies */}
            <div className="p-6">
              <h4 className="font-medium mb-4">Replies</h4>
              <div className="space-y-4">
                {post.replies.map(reply => (
                  <div
                    key={reply.id}
                    className={`p-4 rounded-lg ${
                      reply.isMentor ? 'bg-green-50 border border-green-100' : 'bg-gray-50'
                    }`}
                  >
                    <p className="text-gray-700 mb-2">{reply.content}</p>
                    <div className="flex justify-between text-sm">
                      <span className={`${reply.isMentor ? 'text-green-600 font-medium' : 'text-gray-500'}`}>
                        {reply.author}
                      </span>
                      <span className="text-gray-500">{reply.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Reply */}
              <div className="mt-4 flex space-x-4">
                <input
                  type="text"
                  placeholder="Write a reply..."
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => handleCreateReply(post.id)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center text-sm text-gray-500">
        <p>Remember: This is a supportive space. Be kind and respectful to others.</p>
        <p>For immediate crisis support, please contact emergency services or use our crisis helpline.</p>
      </div>
    </div>
  );
};

export default PeerSupportForum;