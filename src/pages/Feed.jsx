    import React, { useState } from "react";
    import Sidebar from "../components/Sidebar";
    import Topbar from "../components/Topbar";
    import { Heart, MessageCircle, Share2, Send } from "lucide-react";
    import { ThumbsUp } from "lucide-react";

    export default function Feed() {
    return (
        <div style={{ display: "flex", background: "#f8fafc" }}>
        <Sidebar />

        <div style={{ flex: 1, padding: "20px 40px" }}>
            <Topbar />

            {/* Tabs */}
            <div style={tabsContainer}>
            <Tab text="For you" active />
            <Tab text="Following" />
            </div>

            {/* Post Input */}
            <CreatePost />

            {/* Feed */}
            <Post />
            <Post />
        </div>
        </div>
    );
    }

    function Tab({ text, active }) {
    return (
        <div
        style={{
            flex: 1,
            textAlign: "center",
            padding: "14px",
            borderBottom: active ? "3px solid #3b82f6" : "none",
            color: active ? "#2563eb" : "#6b7280",
            fontWeight: "500",
            cursor: "pointer",
        }}
        >
        {text}
        </div>
    );
    }

    const tabsContainer = {
    display: "flex",
    background: "#fff",
    borderRadius: "12px",
    marginBottom: "20px",
    };

    function CreatePost() {
    return (
        <div style={cardStyle}>
        <input
            placeholder="What's on your mind right now?"
            style={{
            width: "100%",
            border: "none",
            outline: "none",
            padding: "14px",
            borderRadius: "12px",
            background: "#f1f5f9",
            }}
        />

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}>
            <button style={postBtn}>Post</button>
        </div>
        </div>
    );
    }

    function Post() {
    const [likes, setLikes] = useState(12);
    const [liked, setLiked] = useState(false);
    const [commentCount, setCommentCount] = useState(1);
    const [showComments, setShowComments] = useState(false); // ✅ FIX

    const handleLike = () => {
        setLiked(!liked);
        setLikes((prev) => (liked ? prev - 1 : prev + 1));
    };

    return (
        <div style={cardStyle}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img src="https://i.pravatar.cc/40" style={avatar} />
            <div>
            <strong>Emma Wilson</strong>
            <p style={{ fontSize: "12px", color: "#090909" }}>
                Product Designer
            </p>
            </div>
        </div>

        {/* Caption */}
        <p style={{ marginTop: "10px" ,color: "#111",aligntext: "left"}}>
            This piece is a reflection of everything we carry inside...
        </p>

        {/* Image */}
        <img
            src="/images/art1.jpg"
            style={{
            width: "100%",
            borderRadius: "12px",
            marginTop: "10px",
            }}
        />

        {/* ✅ ACTION BAR FIX */}
        <div style={actionBar}>
            <div onClick={handleLike} style={actionBtn}>
            <ThumbsUp color={liked ? "#2563eb" : "gray"} />
            {likes} Likes
            </div>

            <div
            onClick={() => setShowComments(!showComments)}
            style={actionBtn}
            >
            <MessageCircle />
            {commentCount} Comments
            </div>

            <div style={actionBtn}>
            <Share2 /> Share
            </div>
        </div>

        {/* ✅ FIXED COMMENTS PASS */}
        {showComments && (
            <Comments onAddComment={() => setCommentCount((c) => c + 1)} />
        )}
        </div>
    );
    }
    function Comments({ onAddComment }) {
    const [comments, setComments] = useState([
        {
        id: 1,
        name: "Harry Kington",
        text: "The composition is beautiful...",
        replies: [
            {
            id: 11,
            name: "Emma Stone",
            text: "Beautifully done!",
            },
        ],
        },
    ]);

    const [newComment, setNewComment] = useState("");

    const addComment = () => {
        if (!newComment.trim()) return;

        setComments([
        ...comments,
        {
            id: Date.now(),
            name: "You",
            text: newComment,
            replies: [],
        },
        ]);

        onAddComment(); // ✅ updates count
        setNewComment("");
    };

    const addReply = (commentId, replyText) => {
        setComments((prev) =>
        prev.map((c) =>
            c.id === commentId
            ? {
                ...c,
                replies: [
                    ...c.replies,
                    {
                    id: Date.now(),
                    name: "You",
                    text: replyText,
                    },
                ],
                }
            : c
        )
        );
    };

    return (
        <div
        style={{
            marginTop: "20px",
            padding: "12px",
            borderTop: "1px solid #e5e7eb",
        }}
        >
        {/* Add Comment */}
        <div style={inputRow}>
            <img src="https://i.pravatar.cc/40" style={avatar} />
            <input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            style={inputStyle}
            />
            <button onClick={addComment} style={sendBtn}>
            Post
            </button>
        </div>

        {/* Comments */}
        {comments.map((c) => (
            <CommentItem key={c.id} comment={c} onReply={addReply} />
        ))}
        </div>
    );
    }

    function CommentItem({ comment, onReply }) {
    const [showReply, setShowReply] = useState(false);
    const [replyText, setReplyText] = useState("");

    const handleReply = () => {
        if (!replyText.trim()) return;
        onReply(comment.id, replyText);
        setReplyText("");
        setShowReply(false);
    };

    return (
        <div style={{ marginTop: "18px" }}>
        <div style={{ display: "flex", gap: "12px" }}>
            {/* Avatar */}
            <img src="https://i.pravatar.cc/35" style={avatarSmall} />

            {/* Content */}
            <div style={{ flex: 1 }}>
            <div style={commentBubble}>
                <strong style={{ fontSize: "14px" }}>{comment.name}</strong>
                <p style={{ margin: "4px 0", fontSize: "13px" }}>
                {comment.text}
                </p>
            </div>

            {/* Actions */}
            <div style={commentActionsNew}>
                <div style={iconBtn}>
    <ThumbsUp size={14} /> Like
    </div>
                <span onClick={() => setShowReply(!showReply)}>Reply</span>
            </div>

            {/* Reply Input */}
            {showReply && (
                <div style={replyInputRow}>
                <input
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write a reply..."
                    style={replyInputNew}
                />
                <button onClick={handleReply} style={replyBtnNew}>
                    Reply
                </button>
                </div>
            )}

            {/* Replies */}
            {comment.replies.map((r) => (
                <div key={r.id} style={replyWrapper}>
                <div style={replyLine} /> {/* 🔥 vertical thread line */}

                <img src="https://i.pravatar.cc/30" style={avatarSmall} />

                <div style={replyBubble}>
<strong style={{ fontSize: "13px", color: "#000" }}>
  {r.name}
</strong>

<p style={{ fontSize: "12px", margin: 0, color: "#000" }}>
  {r.text}
</p>
                </div>
                </div>
            ))}
            </div>
        </div>
        </div>
    );
    }

    function CommentInput() {
    return (
        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <img src="https://i.pravatar.cc/30" style={avatarSmall} />
        <input
            placeholder="Write your comments..."
            style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #e5e7eb",
            }}
        />
        <Send size={18} />
        </div>
    );
    }


    const cardStyle = {
    background: "#fff",
    padding: "16px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    marginBottom: "20px",
    };
    const actionBar = {
    display: "flex",
    gap: "25px",
    marginTop: "12px",
    paddingTop: "10px",
    borderTop: "1px solid #e5e7eb",
    color: "#141517",
    };

    const actionBtn = {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    fontSize: "14px",
    };

    const postBtn = {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    };

    const inputRow = {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
    };

    const inputStyle = {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #e5e7eb",
    outline: "none",
    background: "#fff",
    };

    const sendBtn = {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "20px",
    cursor: "pointer",
    };

    const commentBox = {
    background: "#f1f5f9",
    padding: "10px 14px",
    borderRadius: "12px",
    };

    const commentActions = {
    display: "flex",
    gap: "15px",
    fontSize: "12px",
    color: "#19191a",
    marginTop: "4px",
    cursor: "pointer",
    };

    const replyInput = {
    flex: 1,
    padding: "8px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    };

    const replyBtn = {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "10px",
    };

    const replyBox = {
    display: "flex",
    gap: "8px",
    marginTop: "10px",
    marginLeft: "40px",
    };

    const replyContent = {
    background: "#f9fafb",
    padding: "8px 12px",
    borderRadius: "10px",
    };

    const avatar = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    };

    const avatarSmall = {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    };

    const commentBubble = {
  background: "#f1f5f9",
  padding: "8px 12px",   // smaller
  borderRadius: "12px",
  color: "#000",
  textAlign: "left",     // ✅ important
};
    const commentActionsNew = {
    display: "flex",
    gap: "15px",
    fontSize: "12px",
    color: "#171718",
    marginTop: "6px",
    cursor: "pointer",
    };

    const replyInputRow = {
    display: "flex",
    gap: "8px",
    marginTop: "10px",
    };

    const replyInputNew = {
    flex: 1,
    padding: "10px 14px",
    borderRadius: "20px",
    border: "1px solid #e5e7eb",
    outline: "none",
    background: "#f1f5f9", // ✅ light grey (clean UI)
    color: "#111",
    };

    const replyBtnNew = {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    };

    const replyWrapper = {
    display: "flex",
    gap: "8px",
    marginTop: "12px",
    marginLeft: "30px",
    alignItems: "flex-start",
    };

    const replyBubble = {
  background: "#f1f5f9", // ✅ light like comment
  padding: "6px 10px",   // ✅ smaller height
  borderRadius: "10px",
  color: "#000",         // ✅ black text
  textAlign: "left",     // ✅ fix alignment
};

    const replyLine = {
    width: "2px",
    background: "#e5e7eb",
    marginRight: "6px",
    };

    const iconBtn = {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    cursor: "pointer",
    };