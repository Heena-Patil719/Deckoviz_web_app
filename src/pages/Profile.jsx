import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { ThumbsUp, MessageCircle, Share2 } from "lucide-react";
import { MoreVertical, Bookmark, Send } from "lucide-react";
import {
  User,
  PlusSquare,
  Users,
  UserPlus,
  Search,
  Quote,
  Heart,
  Star,
  Sparkles,
  MapPin,
} from "lucide-react";
import { color } from "three/src/nodes/tsl/TSLCore.js";

export default function Profile() {
  const [visibleCount, setVisibleCount] = useState(2);
const [photos, setPhotos] = useState([]);
  const [activeTab, setActiveTab] = useState("Profile");
  const [rightTab, setRightTab] = useState("Favourite Artworks");

  const artworks = [
    {
      id: 1,
      img: "/images/art1.jpg",
      title: "Boat in Pond",
      author: "Ux Pilot Monet,1919",
      rating: 4.5,
      tags: ["Abstract Artcrafts", "Contemporary"],
      quote:
        "I love the dreamy quality and use of light in this piece. The way light dances through it feels like quiet magic.",
      date: "March 15, 2025",
    },
    {
      id: 2,
      img: "/images/art1.jpg",
      title: "Boat in Pond",
      author: "Ux Pilot Monet,1919",
      rating: 4.5,
      tags: ["Abstract Artcrafts", "Contemporary"],
      quote:
        "I love the dreamy quality and use of light in this piece. The way light dances through it feels like quiet magic.",
      date: "March 15, 2025",
    },
    {
      id: 3,
      img: "/images/art1.jpg",
      title: "Boat in Pond",
      author: "Ux Pilot Monet,1919",
      rating: 4.5,
      tags: ["Abstract Artcrafts", "Contemporary"],
      quote:
        "I love the dreamy quality and use of light in this piece. The way light dances through it feels like quiet magic.",
      date: "March 15, 2025",
    },
  ];
  const followersData = Array(8).fill({
    img: "/images/pfp.jpg",
    username: "emma_25",
    name: "Emma Wilson",
  });
  const postsData = [
    {
      id: 1,
      name: "Emma Wilson",
      role: "Product Designer, Sloth UI",
      img: "/images/pfp.jpg",
      postImg: "/images/art1.jpg",
      text: "This piece is a reflection of everything we carry inside — joy, chaos, calm, wonder.",
      likes: 12,
      comments: 25,
      shares: 186,
    },
    {
      id: 2,
      name: "Emma Wilson",
      role: "Product Designer, Sloth UI",
      img: "/images/pfp.jpg",
      postImg: "/images/art1.jpg",
      text: "Art, for me, is a bridge between what we feel and what we see.",
      likes: 12,
      comments: 25,
      shares: 186,
    },
  ];
  const followingData = Array(8).fill({
    img: "/images/pfp.jpg",
    username: "emma_25",
    name: "Emma Wilson",
  });
const blueBtn = {
  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
};
  const styles = {
    container: {
      display: "flex",
      minHeight: "100vh",
      background: "#f4f5f9",
      fontFamily: "'Inter', sans-serif",
      color: "#1e293b",
    },
    main: {
      flex: 1,
      padding: "20px  ", 
    },
    cover: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "56px", // 🔥 SAME as container
    },

    cover: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "16px",
      filter: "brightness(0.95)", // ✨ slight polish
    },
    topProfileCard: {
      position: "relative",
      width: "80%",
      height: "60px",
      marginTop: "-110px", // 🔥 was -170 (too much)
      marginLeft: "70px", // 🔥 remove side push
      marginRight: "0px",

      background: "rgba(255,255,255,0.95)",
      backdropFilter: "blur(10px)",
      borderRadius: "16px",
      padding: "20px 28px",

      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",

      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      zIndex: 20,
    },
    coverContainer: {
      width: "100%",
      height: "320px",
      borderRadius: "16px",
      overflow: "hidden",
    },
    topProfileLeft: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
    },
    topAvatar: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      border: "4px solid #fff",
      objectFit: "cover",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    topInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    nameTitle: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    topName: {
      fontSize: "22px",
      fontWeight: "700",
      margin: 0,
      color: "#1e293b",
    },
    roleTag: {
      fontSize: "13px",
      color: "#475569",
      background: "transparent",
      fontWeight: "500",
    },
    topButton: {
      background: "#3b82f6",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      padding: "8px 16px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
      marginTop: "4px",
    },
    topStatsRow: {
      display: "flex",
      gap: "40px",
      textAlign: "center",
    },
    statItemTop: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    statValueTop: {
      fontSize: "18px",
      fontWeight: "700",
      color: "#1e293b",
    },
    statLabelTop: {
      fontSize: "13px",
      color: "#64748b",
      fontWeight: "500",
      marginTop: "2px",
    },
tabsCard: {
  display: "flex",
  alignItems: "center",
  width: "100%",
  justifyContent: "space-between", // 🔥 change from gap
  background: "#fff",
  borderRadius: "12px",
  padding: "12px 20px",
},
tabsList: {
  display: "flex",

  gap: "28px",
  flexWrap: "nowrap",      // ✅ scroll if small screen
},
    tabItem: (isActive) => ({
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "15px",
      fontWeight: "600",
      color: isActive ? "#3b82f6" : "#64748b",
      cursor: "pointer",
      position: "relative",
    }),
    tabIndicator: (isActive) => ({
      position: "absolute",
      bottom: "-16px",
      left: 0,
      right: 0,
      height: "3px",
      background: isActive ? "#3b82f6" : "transparent",
      borderRadius: "3px 3px 0 0",
    }),
    searchInputWrapper: {
      position: "relative",
      marginLeft: "20px",
      width: "200px",
    },
    searchInput: {
      width: "100%",
      padding: "10px 10px 10px 36px",
      borderRadius: "8px",
      border: "none",
      background: "#f1f5f9",
      fontSize: "14px",
      color: "#334155",
      outline: "none",
    },
    searchIcon: {
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#94a3b8",
    },
    contentRow: {
      display: "flex",
      gap: "16px",
      marginTop: "24px",
      alignItems: "flex-start",
    },
    leftCol: {
      flex: "0 0 280px",
      background: "#fff",
      borderRadius: "16px",
      padding: "32px 24px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    },
    bigAvatarWrapper: {
      position: "relative",
      marginBottom: "16px",
    },
    bigAvatar: {
      width: "110px",
      height: "110px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid #3b82f6",
      padding: "3px",
    },
    onlineDot: {
      position: "absolute",
      bottom: "6px",
      right: "6px",
      width: "20px",
      height: "20px",
      background: "#a855f7",
      border: "3px solid #fff",
      borderRadius: "50%",
    },
    leftName: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#1e293b",
      margin: "0 0 4px 0",
    },
    leftHandle: {
      fontSize: "14px",
      color: "#64748b",
      margin: "0 0 8px 0",
    },
    leftLocation: {
      fontSize: "14px",
      color: "#475569",
      fontWeight: "500",
      margin: "0 0 24px 0",
    },
    leftStatsRow: {
      display: "flex",
      justifyContent: "space-between",
      width: "100%",
      padding: "20px 0",
      borderTop: "1px solid #f1f5f9",
      borderBottom: "1px solid #f1f5f9",
      marginBottom: "24px",
    },
    leftAboutTitle: {
      fontSize: "16px",
      fontWeight: "700",
      color: "#1e293b",
      margin: "0 0 12px 0",
      alignSelf: "flex-start",
    },
    leftAboutText: {
      fontSize: "14px",
      color: "#475569",
      lineHeight: "1.6",
      textAlign: "left",
      margin: "0 0 16px 0",
    },
    leftStylesTitle: {
      fontSize: "16px",
      fontWeight: "700",
      color: "#1e293b",
      margin: "0 0 12px 0",
      alignSelf: "flex-start",
    },
    tagsContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      width: "100%",
    },
    tag: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "13px",
      color: "#475569",
      background: "#f8fafc",
      padding: "6px 12px",
      borderRadius: "20px",
      fontWeight: "500",
      whiteSpace: "nowrap",
    },
    tagIcon: {
      color: "#93c5fd",
    },
    rightCol: {
      flex: 1,
    },
    rightTabsCard: {
      background: "#fff",
      borderRadius: "16px",
      display: "flex",
      flexDirection: "column",
      boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
    },
    rightTabsHeader: {
      display: "flex",
      borderBottom: "1px solid #e2e8f0",
      marginBottom: "16px",
    },
    rightTab: (isActive) => ({
      flex: 1,
      textAlign: "center",
      padding: "20px 0",
      fontSize: "15px",
      fontWeight: "600",
      color: isActive ? "#1e293b" : "#64748b",
      cursor: "pointer",
      position: "relative",
    }),
    rightTabIndicator: (isActive) => ({
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "2px",
      background: isActive ? "#3b82f6" : "transparent",
    }),
    artworkList: {
      padding: "0 24px 24px 24px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    artworkCard: {
      display: "flex",
      gap: "20px",
      padding: "20px",
      borderRadius: "12px",
      border: "1px solid #f1f5f9",
      position: "relative",
      background: "#fafafa",
    },
    artworkImg: {
      width: "160px",
      height: "120px",
      borderRadius: "12px",
      objectFit: "cover",
    },
    artworkContent: {
      flex: 1,
    },
    artworkHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    artworkTitle: {
      fontSize: "17px",
      fontWeight: "700",
      color: "#1e293b",
      margin: "0 0 4px 0",
    },
    artworkAuthor: {
      fontSize: "13px",
      color: "#64748b",
      margin: "0 0 10px 0",
    },
    artworkRating: {
      display: "flex",
      alignItems: "center",
      gap: "4px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#334155",
      marginBottom: "12px",
    },
    starSection: {
      display: "flex",
      color: "#fbbf24",
      gap: "2px",
    },
    starHalf: {
      color: "#fde047",
    },
    artworkTagsRow: {
      display: "flex",
      gap: "8px",
      marginBottom: "16px",
    },
    artworkTag: {
      fontSize: "12px",
      fontWeight: "600",
      color: "#475569",
      background: "#e2e8f0",
      padding: "4px 10px",
      borderRadius: "999px",
    },
    quoteBox: {
      fontSize: "13px",
      color: "#3b82f6",
      lineHeight: "1.5",
      fontWeight: "500",
      fontStyle: "italic",
      marginBottom: "8px",
      position: "relative",
      paddingLeft: "20px",
      paddingRight: "20px",
    },
    quoteIconLeft: {
      position: "absolute",
      left: 0,
      top: "2px",
    },
    quoteIconRight: {
      position: "absolute",
      display: "inline-block",
      marginLeft: "6px",
      verticalAlign: "bottom",
    },
    artworkDate: {
      fontSize: "12px",
      color: "#94a3b8",
      marginTop: "8px",
    },
    heartIcon: {
      color: "#ef4444",
      fill: "#ef4444",
      cursor: "pointer",
    },
    viewMoreBox: {
      textAlign: "center",
      padding: "16px 0",
      borderTop: "1px solid #f1f5f9",
      color: "#64748b",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
    },
    followersContainer: {
      background: "#fff",
      borderRadius: "16px",
      padding: "24px",
      marginTop: "20px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    },

    followersTitle: {
      fontSize: "16px",
      fontWeight: "600",
      marginBottom: "20px",
      textAlign: "left", // 🔥 FIX
      color: "#1e293b",
    },
    followerRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 0", // 🔥 more spacing
      borderBottom: "1px solid #e2e8f0", // softer line
    },
    followerLeft: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },

    followerAvatar: {
      width: "42px",
      height: "42px",
      borderRadius: "50%",
      objectFit: "cover",
    },

    followerUsername: {
      fontSize: "14px",
      fontWeight: "600",
      color: "#1e293b", // 🔥 darker
    },

    followerName: {
      fontSize: "13px",
      color: "#64748b", // subtle gray
    },

    followBtn: {
      background: "#e5e7eb",
      border: "none",
      borderRadius: "8px",
      padding: "6px 16px",
      fontSize: "13px",
      fontWeight: "600",
      color: "#1e293b", // 🔥 BLACK TEXT
      cursor: "pointer",
    },
    postContainer: {
      marginTop: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },

    postCard: {
      background: "#fff",
      borderRadius: "16px",
      padding: "20px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    },
postHeader: {
  display: "flex",
  justifyContent: "space-between", // 🔥 important
  alignItems: "center",
  marginBottom: "12px",
},
    postAvatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
    },

   postName: {
  fontWeight: "700", // 🔥 bold
  fontSize: "15px",
  color: "#000", // 🔥 BLACK
},

 postRole: {
  fontSize: "12px",
  color: "#64748b",
},
    postText: {
      fontSize: "14px",
      marginBottom: "12px",
      color: "#334155",
    },

    postImage: {
      width: "100%",
      borderRadius: "12px",
      marginBottom: "12px",
    },

    postActions: {
      display: "flex",
      gap: "20px",
      fontSize: "13px",
      color: "#64748b",
      marginBottom: "10px",
    },
commentBox: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "12px",
  background: "#d8dde2",
  padding: "6px 12px",
  borderRadius: "30px",
},

 commentInput: {
  flex: 1,
  padding: "10px 40px 10px 10px",
  borderRadius: "20px",
  border: "none",
  background: "transparent",
  outline: "none",
  fontSize: "14px",
  color: "#000", // 🔥 BLACK TEXT
},
  };
return (
  <div
    style={{
      background: "#f8fafc",
      minHeight: "100vh",
    }}
  >
    {/* 🔥 TOPBAR FULL WIDTH */}
    <Topbar />

    {/* 🔥 BODY */}
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
      }}
    >
      {/* 🔥 SIDEBAR */}
      <Sidebar />

      {/* 🔥 MAIN CONTENT */}
      <div style={{ flex: 1 }}>
        <div style={styles.main}>
          {/* 🔥 COVER IMAGE */}
<div style={styles.coverContainer}>
  <img src="/images/cover.png" alt="cover" style={styles.cover} />
</div>
          {/* ALL YOUR EXISTING CONTENT HERE */}
            <div style={styles.topProfileCard}>
              <div style={styles.topProfileLeft}>
                <img src="/images/pfp.jpg" alt="pfp" style={styles.topAvatar} />
                <div style={styles.topInfo}>
                  <div style={styles.nameTitle}>
                    <h2 style={styles.topName}>Suraj Pandya</h2>
                  </div>
                  <span style={styles.roleTag}>AI Enthusiast</span>
                </div>
                <button style={{ ...styles.topButton, marginLeft: "10px" }}>
                  + AI Photo Manager
                </button>
              </div>
<input
  type="file"
  accept="image/*"
  id="uploadInput"
  style={{ display: "none" }}
  onChange={(e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotos((prev) => [url, ...prev]); // 🔥 save + show
    }
  }}
/>
              <div style={styles.topStatsRow}>
                <div style={styles.statItemTop}>
                  <span style={styles.statValueTop}>548</span>
                  <span style={styles.statLabelTop}>Post</span>
                </div>
                <div style={styles.statItemTop}>
                  <span style={styles.statValueTop}>12.7k</span>
                  <span style={styles.statLabelTop}>Followers</span>
                </div>
                <div style={styles.statItemTop}>
                  <span style={styles.statValueTop}>221</span>
                  <span style={styles.statLabelTop}>Following</span>
                </div>
              </div>
            </div>

            <div style={styles.tabsCard}>
              <div style={styles.tabsList}>
                {[
  { name: "Profile", icon: User },
  { name: "Post", icon: PlusSquare },
  { name: "AI Photo Manager", icon: Sparkles }, // ✅ NEW TAB
  { name: "Followers", icon: Users },
  { name: "Following", icon: UserPlus },
].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.name;
                  return (
                    <div
                      key={tab.name}
                      style={styles.tabItem(isActive)}
                      onClick={() => setActiveTab(tab.name)}
                    >
                      <Icon size={18} />
                      {tab.name}
                      <div style={styles.tabIndicator(isActive)} />
                    </div>
                  );
                })}
              </div>

              <div style={styles.searchInputWrapper}>
                <Search size={16} style={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search Followers ..."
                  style={styles.searchInput}
                />
              </div>
            </div>

           {activeTab === "Post" ? (

  // ✅ POST UI
  <div style={styles.postContainer}>
    {postsData.map((post) => (
      <div key={post.id} style={styles.postCard}>
        
        <div style={styles.postHeader}>
  
  {/* LEFT */}
  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
    <img src={post.img} style={styles.postAvatar} />

    <div>
      <div style={styles.postName}>{post.name}</div>
      <div style={styles.postRole}>{post.role}</div>
    </div>
  </div>

  {/* RIGHT (3 dots) */}
  <MoreVertical size={18} style={{ color: "#64748b", cursor: "pointer" }} />

</div>

        <div style={styles.postText}>{post.text}</div>

       <div style={{ position: "relative" }}>
  <img src={post.postImg} style={styles.postImage} />

  <Bookmark
    size={18}
    style={{
      position: "absolute",
      top: "12px",
      right: "12px",
      color: "#64748b",
      cursor: "pointer",
      background: "#fff",
      borderRadius: "50%",
      padding: "4px",
    }}
  />
</div>
        <div style={styles.postActions}>
          <span><ThumbsUp size={14}/> {post.likes}</span>
          <span><MessageCircle size={14}/> {post.comments}</span>
          <span><Share2 size={14}/> {post.shares}</span>
        </div>

<div style={styles.commentBox}>
  
  <img src={post.img} style={styles.postAvatar} />

  <div style={{ position: "relative", width: "100%" }}>
    
    <input
      type="text"
      placeholder="Write your comments..."
      style={styles.commentInput}
    />

    {/* SEND BUTTON */}
    <Send
      size={18}
      style={{
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        color: "#3b82f6",
        cursor: "pointer",
      }}
    />

  </div>

</div>
      </div>
    ))}
  </div>

) : activeTab === "AI Photo Manager" ? (

  <div style={{
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  }}>

    {/* HEADER */}
    <h2 style={{ marginBottom: "15px", color: "#282121" }}>AI Photo Manager</h2>

    {/* SEARCH BAR */}
    <div style={{
      display: "flex",
      gap: "10px",
      marginBottom: "20px"
    }}>
 <input
  placeholder="Search your photos..."
  style={{
    flex: 1,
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "#d6dbe2",   // 🔥 dark
    color: "#282121",
    outline: "none"
  }}
      /><button
  style={blueBtn}
  onClick={() => document.getElementById("uploadInput").click()}
>
  Create New +
</button>
    </div>

    {/* COLLECTIONS */}
    <h3 style={{color:"#242222"}}>Recent Collections</h3>
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "15px",
      marginTop: "10px"
    }}>
      {[1,2,3].map((i) => (
        <div key={i} style={{
          height: "120px",
          borderRadius: "12px",
          backgroundImage: "url('/images/art1.jpg')",
          backgroundSize: "cover",
          color: "#fff",
          display: "flex",
          alignItems: "end",
          padding: "10px",
          fontWeight: "600"
        }}>
          Abstract <br/> 42 Images
        </div>
      ))}

      {/* NEW COLLECTION CARD */}
      <div style={{
        height: "120px",
        borderRadius: "12px",
        border: "2px dashed #cbd5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#64748b",
        fontWeight: "600"
      }}>
        + New Collection
      </div>
    </div>

    {/* PHOTOS */}
    <h3 style={{ marginTop: "25px", color: "#242222" }}>Recent Photos</h3>
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "15px",
      marginTop: "10px"
    }}>
   {photos.map((img, i) => (
  <img
    key={i}
    src={img}
    style={{
      width: "100%",
      height: "120px",
      objectFit: "cover",
      borderRadius: "12px"
    }}
  />
))}
    </div>

    {/* STORAGE */}
    <div style={{
      marginTop: "25px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#f1f5f9",
      padding: "15px",
      borderRadius: "12px"
    }}>
      <span>Storage: 32.5 Gb / 100 Gb</span>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
  style={blueBtn}
  onClick={() => document.getElementById("uploadInput").click()}
>
  Upload Photos
</button>

        <button style={{
          background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  color: "#dee1e6",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
        }}>
          Clean Storage
        </button>
      </div>
    </div>

  </div>
  ): activeTab === "Followers" ? (

  // ✅ FOLLOWERS UI
  <div style={styles.followersContainer}>
    <h3 style={styles.followersTitle}>Followers</h3>

    {followersData.map((user, index) => (
      <div key={index} style={styles.followerRow}>
        <div style={styles.followerLeft}>
          <img src={user.img} style={styles.followerAvatar} />
          <div>
            <div style={styles.followerUsername}>{user.username}</div>
            <div style={styles.followerName}>{user.name}</div>
          </div>
        </div>

        <button style={styles.followBtn}>Following</button>
      </div>
    ))}
  </div>

) : activeTab === "Following" ? (

  // ✅ FOLLOWING UI
  <div style={styles.followersContainer}>
    <h3 style={styles.followersTitle}>Following</h3>

    {followingData.map((user, index) => (
      <div key={index} style={styles.followerRow}>
        <div style={styles.followerLeft}>
          <img src={user.img} style={styles.followerAvatar} />
          <div>
            <div style={styles.followerUsername}>{user.username}</div>
            <div style={styles.followerName}>{user.name}</div>
          </div>
        </div>

        <button style={styles.followBtn}>Following</button>
      </div>
    ))}
  </div>

) : (
              <div style={styles.contentRow}>
                {/* LEFT COLUMN */}
                <div style={styles.leftCol}>
                  <div style={styles.bigAvatarWrapper}>
                    <img
                      src="/images/pfp.jpg"
                      alt="pfp"
                      style={styles.bigAvatar}
                    />
                    <div style={styles.onlineDot} />
                  </div>

                  <h2 style={styles.leftName}>Suraj Pandya</h2>
                  <p style={styles.leftHandle}>@suraj.pandya_123</p>
                  <p style={styles.leftLocation}>UK, London Metropolitan</p>

                  <div style={styles.leftStatsRow}>
                    <div style={styles.statItemTop}>
                      <span style={styles.statValueTop}>548</span>
                      <span style={styles.statLabelTop}>Post</span>
                    </div>
                    <div style={styles.statItemTop}>
                      <span style={styles.statValueTop}>12.7k</span>
                      <span style={styles.statLabelTop}>Followers</span>
                    </div>
                    <div style={styles.statItemTop}>
                      <span style={styles.statValueTop}>221</span>
                      <span style={styles.statLabelTop}>Following</span>
                    </div>
                  </div>

                  <h3 style={styles.leftAboutTitle}>About me</h3>
                  <p style={styles.leftAboutText}>
                    Hi there! I'm Suraj Pandya — an AI enthusiast...
                  </p>

                  <h3 style={styles.leftStylesTitle}>
                    My Favourite Art Styles
                  </h3>
                  <div style={styles.tagsContainer}>
                    {[
                      "Surrealism",
                      "Abstract Expressionism",
                      "Conceptual Portraits",
                      "Minimalism",
                    ].map((style, idx) => (
                      <div key={idx} style={styles.tag}>
                        <Sparkles size={14} style={styles.tagIcon} />
                        {style}
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT COLUMN */}
                <div style={styles.rightCol}>
                  <div style={styles.rightTabsCard}>
                    {/* Tabs */}
                    <div style={styles.rightTabsHeader}>
                      {["Favourite Artworks", "Favourite Collections"].map(
                        (rt) => (
                          <div
                            key={rt}
                            style={styles.rightTab(rightTab === rt)}
                            onClick={() => setRightTab(rt)}
                          >
                            {rt}
                            <div
                              style={styles.rightTabIndicator(rightTab === rt)}
                            />
                          </div>
                        ),
                      )}
                    </div>

                    {/* 🔥 ARTWORK LIST BACK */}
                    <div style={styles.artworkList}>
                      {artworks.slice(0, visibleCount).map((work) => (
                        <div key={work.id} style={styles.artworkCard}>
                          <img src={work.img} style={styles.artworkImg} />

                          <div style={styles.artworkContent}>
                            <div style={styles.artworkHeader}>
                              <div>
                                <h4 style={styles.artworkTitle}>
                                  {work.title}
                                </h4>
                                <p style={styles.artworkAuthor}>
                                  {work.author}
                                </p>
                              </div>
                              <Heart size={18} style={styles.heartIcon} />
                            </div>

                            <div style={styles.artworkRating}>
                              <div style={styles.starSection}>
                                <Star size={14} fill="#fbbf24" />
                                <Star size={14} fill="#fbbf24" />
                                <Star size={14} fill="#fbbf24" />
                                <Star size={14} fill="#fbbf24" />
                                <Star size={14} fill="#fde047" />
                              </div>
                              {work.rating}
                            </div>

                            <div style={styles.artworkTagsRow}>
                              {work.tags.map((tag, i) => (
                                <span key={i} style={styles.artworkTag}>
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <div style={styles.quoteBox}>{work.quote}</div>

                            <div style={styles.artworkDate}>
                              Posted on {work.date}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* View More */}
                    <div
                      style={styles.viewMoreBox}
                      onClick={() =>
                        visibleCount >= artworks.length
                          ? setVisibleCount(2)
                          : setVisibleCount((prev) => prev + 2)
                      }
                    >
                      {visibleCount >= artworks.length
                        ? "↑ View Less"
                        : "↓ View More"}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
