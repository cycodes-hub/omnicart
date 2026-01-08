import React, { useState } from 'react';
import { FaArrowLeft, FaPaperPlane } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

const ChatPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Kunin ang pangalan ng delivery man mula sa navigation state
    const manName = location.state?.manName || "Delivery Man";

    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm on my way to deliver your order.", sender: 'man', time: '10:00 AM' },
        { id: 2, text: "Okay, thank you! Please be careful.", sender: 'me', time: '10:02 AM' },
    ]);
    const [input, setInput] = useState("");

    const handleSendMessage = () => {
        if (input.trim() === "") return;

        const newMessage = {
            id: messages.length + 1,
            text: input,
            sender: 'me',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, newMessage]);
        setInput("");
    };

    return (
        <div style={styles.container}>
            {/* HEADER */}
            <div style={styles.header}>
                <FaArrowLeft style={styles.backBtn} onClick={() => navigate(-1)} />
                <div style={styles.headerInfo}>
                    <div style={styles.avatar}>{manName.charAt(0)}</div>
                    <div>
                        <h3 style={styles.manName}>{manName}</h3>
                        <p style={styles.statusText}>Online</p>
                    </div>
                </div>
            </div>

            {/* CHAT AREA */}
            <div style={styles.chatBox}>
                {messages.map((msg) => (
                    <div key={msg.id} style={msg.sender === 'me' ? styles.myMsgRow : styles.manMsgRow}>
                        <div style={msg.sender === 'me' ? styles.myBubble : styles.manBubble}>
                            {msg.text}
                            <span style={styles.timeText}>{msg.time}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* INPUT AREA */}
            <div style={styles.inputArea}>
                <input 
                    type="text" 
                    placeholder="Type a message..." 
                    style={styles.textInput}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button style={styles.sendBtn} onClick={handleSendMessage}>
                    <FaPaperPlane />
                </button>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: '#F5F5F5',
    },
    header: {
        backgroundColor: '#003366', // Blue color gaya ng buttons mo
        color: 'white',
        padding: '15px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    },
    backBtn: { fontSize: '20px', cursor: 'pointer' },
    headerInfo: { display: 'flex', alignItems: 'center', gap: '10px' },
    avatar: {
        width: '40px', height: '40px', borderRadius: '50%',
        backgroundColor: '#A39992', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontWeight: 'bold'
    },
    manName: { margin: 0, fontSize: '18px' },
    statusText: { margin: 0, fontSize: '12px', opacity: 0.8 },
    chatBox: {
        flex: 1, padding: '20px', overflowY: 'auto',
        display: 'flex', flexDirection: 'column', gap: '15px'
    },
    myMsgRow: { display: 'flex', justifyContent: 'flex-end' },
    manMsgRow: { display: 'flex', justifyContent: 'flex-start' },
    myBubble: {
        backgroundColor: '#2B5797', color: 'white',
        padding: '10px 15px', borderRadius: '15px 15px 0 15px',
        maxWidth: '70%', position: 'relative'
    },
    manBubble: {
        backgroundColor: '#E1E1E1', color: '#333',
        padding: '10px 15px', borderRadius: '15px 15px 15px 0',
        maxWidth: '70%', position: 'relative'
    },
    timeText: {
        display: 'block', fontSize: '10px', marginTop: '5px',
        textAlign: 'right', opacity: 0.7
    },
    inputArea: {
        padding: '15px', backgroundColor: 'white',
        display: 'flex', gap: '10px', alignItems: 'center',
        borderTop: '1px solid #DDD'
    },
    textInput: {
        flex: 1, padding: '12px 15px', borderRadius: '25px',
        border: '1px solid #DDD', outline: 'none'
    },
    sendBtn: {
        backgroundColor: '#2B5797', color: 'white',
        border: 'none', width: '45px', height: '45px',
        borderRadius: '50%', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
    }
};

export default ChatPage;