import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const CURRENT_USER = {
  name: "PixelK9",
  avatar: "https://i.pravatar.cc/100?img=12",
  level: 45,
};

const initialPosts = [
  {
    id: 1,
    user: "SynthWaveKid",
    avatar: "https://i.pravatar.cc/100?img=15",
    time: "10 min ago",
    text: "Anyone down for a heist in GTA Online? Just loaded up.",
    image: null,
    likes: 4,
    likedByMe: false,
    comments: [
      { id: 1, user: "GhostReaper", avatar: "https://i.pravatar.cc/100?img=21", text: "I'm in!", time: "8 min ago" },
    ],
    showComments: false,
  },
  {
    id: 2,
    user: "BlazeOP",
    avatar: "https://i.pravatar.cc/100?img=24",
    time: "25 min ago",
    text: "Valorant ranked grind tonight. Need 2 serious players.",
    image: null,
    likes: 7,
    likedByMe: false,
    comments: [],
    showComments: false,
  },
  {
    id: 3,
    user: "PixelK9",
    avatar: "https://i.pravatar.cc/100?img=12",
    time: "1 hour ago",
    text: "Unlocked diamond camo in Warzone 🔥",
    image: null,
    likes: 12,
    likedByMe: false,
    comments: [
      { id: 1, user: "NovaX", avatar: "https://i.pravatar.cc/100?img=23", text: "Let's gooo! 🔥", time: "55 min ago" },
      { id: 2, user: "ShadowStrike", avatar: "https://i.pravatar.cc/100?img=22", text: "How long did it take?", time: "50 min ago" },
    ],
    showComments: false,
  },
  {
    id: 4,
    user: "ShadowStrike",
    avatar: "https://i.pravatar.cc/100?img=22",
    time: "2 hours ago",
    text: "FIFA Pro Club trials starting this weekend.",
    image: null,
    likes: 3,
    likedByMe: false,
    comments: [],
    showComments: false,
  },
];

const recentGames = [
  { name: "GTA V", img: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png" },
  { name: "Valorant", img: "https://upload.wikimedia.org/wikipedia/en/b/ba/Valorant_cover.jpg" },
  { name: "Warzone", img: "https://upload.wikimedia.org/wikipedia/en/0/05/Call_of_Duty_Warzone_cover.jpg" },
];

const friends = [
  { name: "GhostReaper", level: 52, activity: "Playing Warzone", avatar: "https://i.pravatar.cc/100?img=21", online: true },
  { name: "ShadowStrike", level: 38, activity: "In GTA Online", avatar: "https://i.pravatar.cc/100?img=22", online: true },
  { name: "NovaX", level: 44, activity: "Last seen 2h ago", avatar: "https://i.pravatar.cc/100?img=23", online: false },
];

const voiceRooms = [
  { name: "GTA Online Squad", logo: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png", members: 4 },
  { name: "Valorant Ranked", logo: "https://upload.wikimedia.org/wikipedia/en/b/ba/Valorant_cover.jpg", members: 2 },
  { name: "Warzone Tactical", logo: "https://imgs.search.brave.com/xNcScUlS2QeCllaEE0QwWo9Cdpop6GFv_hzM4wYa4vY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dvcmVzLnlydWNkLmNvbS93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8wMy9XYXJ6b25lX2xvZ29fUE5HMi5wbmc", members: 6 },
  { name: "FIFA Pro Club", logo: "https://imgs.search.brave.com/vjrryF1E222_xUotG-AOd0HytjBKgj2KlkyyKvURT1M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxscGFwZXJhY2Nlc3MuY29tL2Z1bGwvODY0NjY2MS5qcGc", members: 3 },
];

/* ---------------- PS CUSTOM CURSOR ---------------- */
const PSCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const symbolRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);
  const [symbol, setSymbol] = useState("○");
  const symbolIndex = useRef(0);

  const symbols = ["○", "×", "△", "□"];
  const symbolColors = ["#3498DB", "#E74C3C", "#2ECC71", "#F39C12"];

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onClick = () => {
      symbolIndex.current = (symbolIndex.current + 1) % symbols.length;
      setSymbol(symbols[symbolIndex.current]);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      }
      if (symbolRef.current) {
        symbolRef.current.style.transform = `translate(${pos.current.x - 12}px, ${pos.current.y - 28}px)`;
      }
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 18}px, ${ring.current.y - 18}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const colorIndex = symbols.indexOf(symbol);
  const currentColor = symbolColors[colorIndex];

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* Trailing ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: `1.5px solid ${currentColor}`,
          boxShadow: `0 0 8px ${currentColor}80`,
          pointerEvents: "none",
          zIndex: 99999,
          transition: "border-color 0.3s, box-shadow 0.3s",
          willChange: "transform",
        }}
      />

      {/* PS symbol label above dot */}
      <div
        ref={symbolRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          color: currentColor,
          fontSize: 16,
          fontWeight: "bold",
          lineHeight: 1,
          pointerEvents: "none",
          zIndex: 100000,
          textShadow: `0 0 6px ${currentColor}`,
          transition: "color 0.3s, text-shadow 0.3s",
          willChange: "transform",
          userSelect: "none",
        }}
      >
        {symbol}
      </div>

      {/* Core dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: currentColor,
          boxShadow: `0 0 10px ${currentColor}, 0 0 20px ${currentColor}60`,
          pointerEvents: "none",
          zIndex: 100001,
          transition: "background 0.3s, box-shadow 0.3s",
          willChange: "transform",
        }}
      />
    </>
  );
};

/* ---- SINGLE POST CARD ---- */
const PostCard = ({ post, onLike, onComment, onToggleComments }) => {
  const [commentText, setCommentText] = useState("");
  const inputRef = useRef(null);

  const handleSendComment = () => {
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onComment(post.id, trimmed);
    setCommentText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendComment();
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1c1c1c] rounded-xl mb-4 overflow-hidden"
    >
      {/* Post header + body */}
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <img src={post.avatar} alt="" className="w-11 rounded-full" />
          <div>
            <h4 className="font-semibold text-sm">{post.user}</h4>
            <span className="text-xs text-gray-500">{post.time}</span>
          </div>
        </div>

        <p className="text-sm text-gray-200 mb-3 leading-relaxed">{post.text}</p>

        {post.image && (
          <img src={post.image} alt="" className="rounded-lg max-h-72 w-full object-cover mb-3" />
        )}

        {/* Actions */}
        <div className="flex gap-5 text-sm border-t border-[#2a2a2a] pt-3">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => onLike(post.id)}
            className={`flex items-center gap-1.5 transition-colors ${
              post.likedByMe ? "text-blue-400" : "text-gray-400 hover:text-white"
            }`}
          >
            <span>{post.likedByMe ? "👍" : "👍"}</span>
            <span>{post.likes} {post.likes === 1 ? "Like" : "Likes"}</span>
          </motion.button>

          <button
            onClick={() => onToggleComments(post.id)}
            className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
          >
            💬 {post.comments.length} {post.comments.length === 1 ? "Comment" : "Comments"}
          </button>
        </div>
      </div>

      {/* Comments section */}
      <AnimatePresence>
        {post.showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-[#2a2a2a] bg-[#161616] overflow-hidden"
          >
            <div className="p-4 space-y-3 max-h-60 overflow-y-auto">
              {post.comments.length === 0 && (
                <p className="text-xs text-gray-500 text-center">No comments yet. Be first!</p>
              )}
              {post.comments.map((c) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-2"
                >
                  <img src={c.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
                  <div className="bg-[#222] rounded-xl px-3 py-2 flex-1">
                    <span className="text-xs font-semibold text-blue-400">{c.user} </span>
                    <span className="text-xs text-gray-300">{c.text}</span>
                    <div className="text-[10px] text-gray-600 mt-0.5">{c.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Comment input */}
            <div className="flex items-center gap-2 px-4 pb-4">
              <img src={CURRENT_USER.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
              <div className="flex-1 flex items-center bg-[#2a2a2a] rounded-full px-3 py-2 gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none"
                />
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={handleSendComment}
                  disabled={!commentText.trim()}
                  className={`text-blue-400 hover:text-blue-300 transition-colors disabled:opacity-30`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ---- MAIN COMMUNITY ---- */
const Community = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState(initialPosts);
  const [newPostText, setNewPostText] = useState("");
  const [newPostImage, setNewPostImage] = useState(null);
  const [posting, setPosting] = useState(false);
  const fileRef = useRef(null);

  const handlePostSubmit = () => {
    const trimmed = newPostText.trim();
    if (!trimmed && !newPostImage) return;

    setPosting(true);
    setTimeout(() => {
      const newPost = {
        id: Date.now(),
        user: CURRENT_USER.name,
        avatar: CURRENT_USER.avatar,
        time: "Just now",
        text: trimmed,
        image: newPostImage,
        likes: 0,
        likedByMe: false,
        comments: [],
        showComments: false,
      };
      setPosts((prev) => [newPost, ...prev]);
      setNewPostText("");
      setNewPostImage(null);
      setPosting(false);
    }, 400);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handlePostSubmit();
    }
  };

  const handleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleComment = (postId, text) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: Date.now(),
                  user: CURRENT_USER.name,
                  avatar: CURRENT_USER.avatar,
                  text,
                  time: "Just now",
                },
              ],
            }
          : p
      )
    );
  };

  const handleToggleComments = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, showComments: !p.showComments } : p
      )
    );
  };

  return (
    <div className="bg-[#0b0b0d] text-white min-h-screen font-sans">

      {/* PS CUSTOM CURSOR */}
      <PSCursor />

      {/* NAVBAR */}
      <nav className="bg-black h-[60px] flex justify-between items-center px-8 border-b border-[#1a1a1a] sticky top-0 z-50">
        <div className="flex items-center gap-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            className="w-8 h-8 text-blue-500"
            fill="currentColor"
            onClick={() => navigate("/")}
          >
            <path d="M15.858 11.451c-.313.395-1.079.676-1.079.676l-5.696 2.046v-1.509l4.192-1.493c.476-.17.549-.412.162-.538-.386-.127-1.085-.09-1.56.08l-2.794.984v-1.566l.161-.054s.807-.286 1.942-.412c1.135-.125 2.525.017 3.616.43 1.23.39 1.368.962 1.056 1.356M9.625 8.883v-3.86c0-.453-.083-.87-.508-.988-.326-.105-.528.198-.528.65v9.664l-2.606-.827V2c1.108.206 2.722.692 3.59.985 2.207.757 2.955 1.7 2.955 3.825 0 2.071-1.278 2.856-2.903 2.072Zm-8.424 3.625C-.061 12.15-.271 11.41.304 10.984c.532-.394 1.436-.69 1.436-.69l3.737-1.33v1.515l-2.69.963c-.474.17-.547.411-.161.538.386.126 1.085.09 1.56-.08l1.29-.469v1.356l-.257.043a8.45 8.45 0 0 1-4.018-.323Z" />
          </svg>
          {["Games", "PS5", "PS4", "PS Plus", "Accessories", "News", "Store", "Support"].map((item, i) => (
            <a key={i} href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full text-sm transition-colors">
          Sign In
        </button>
      </nav>

      {/* DASHBOARD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5 max-w-7xl mx-auto">

        {/* LEFT PANEL */}
        <div className="bg-[#141414] rounded-2xl p-5 h-fit">
          <div className="text-center">
            <img src={CURRENT_USER.avatar} alt="" className="w-28 mx-auto rounded-full mb-3 ring-2 ring-blue-600" />
            <h2 className="text-xl font-semibold">{CURRENT_USER.name}</h2>
            <p className="text-gray-400 text-sm">Level {CURRENT_USER.level}</p>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold mb-3 text-sm text-gray-300">Recent Games</h4>
            <div className="flex gap-3">
              {recentGames.map((game, i) => (
                <img key={i} src={game.img} alt={game.name} className="w-16 rounded-lg hover:scale-105 transition-transform" />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold mb-3 text-sm text-gray-300">Online Friends</h4>
            {friends.map((friend, i) => (
              <div key={i} className="flex items-center justify-between bg-[#1c1c1c] p-3 rounded-lg mt-2 hover:bg-[#222] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={friend.avatar} alt="" className="w-10 rounded-full" />
                    <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#1c1c1c] ${friend.online ? "bg-green-500" : "bg-gray-500"}`} />
                  </div>
                  <div>
                    <span className="block font-semibold text-sm">{friend.name}</span>
                    <span className="text-xs text-gray-400">{friend.activity}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Lv {friend.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER PANEL */}
        <div className="bg-[#141414] rounded-2xl p-5">

          {/* CREATE POST */}
          <div className="bg-[#1c1c1c] p-4 rounded-xl mb-6">
            <div className="flex gap-3">
              <img src={CURRENT_USER.avatar} alt="" className="w-11 h-11 rounded-full flex-shrink-0" />
              <textarea
                placeholder="What's on your mind? (Ctrl+Enter to post)"
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-[#2a2a2a] text-white p-3 rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-blue-600 text-sm transition-all"
                rows="3"
              />
            </div>

            {newPostImage && (
              <div className="relative mt-3">
                <img src={newPostImage} alt="" className="rounded-lg max-h-60 object-cover w-full" />
                <button
                  onClick={() => setNewPostImage(null)}
                  className="absolute top-2 right-2 bg-black/70 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-black"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => fileRef.current?.click()}
                className="text-sm text-blue-500 hover:text-blue-400 flex items-center gap-1"
              >
                📷 Upload Image
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setNewPostImage(URL.createObjectURL(e.target.files[0]))}
              />

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handlePostSubmit}
                disabled={posting || (!newPostText.trim() && !newPostImage)}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed px-5 py-2 rounded-full text-sm transition-colors flex items-center gap-2"
              >
                {posting ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-3 h-3 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Posting...
                  </>
                ) : "Post"}
              </motion.button>
            </div>
          </div>

          {/* POSTS FEED */}
          <div>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
                onToggleComments={handleToggleComments}
              />
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-[#141414] rounded-2xl p-5 h-fit">
          <h3 className="font-semibold mb-4 text-sm text-gray-300 tracking-widest uppercase">Voice Rooms</h3>

          {voiceRooms.map((room, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 4 }}
              className="flex justify-between items-center bg-[#1c1c1c] p-3 rounded-xl mb-3 hover:bg-[#252525] transition-colors"
            >
              <div className="flex items-center gap-3">
                <img src={room.logo} alt="" className="w-8 h-8 rounded-md object-cover" />
                <div>
                  <span className="text-sm block">{room.name}</span>
                  <span className="text-[10px] text-gray-500">{room.members} in room</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-green-400">Join</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;