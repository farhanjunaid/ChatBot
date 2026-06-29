import { useState, useRef, useEffect } from 'react';
import {
  FaUser,
  FaLaugh,
  FaFlask,
  FaInfoCircle,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaArrowUp,
} from 'react-icons/fa';
import { RiMessage2Fill } from 'react-icons/ri';

import { themes } from '../styles/theme';
import {
  BOT_NAME,
  BOT_RESPONSES,
  MODULES,
  isNameQuestion,
  buildModulePrompt,
} from '../constants/bot';
import {
  generateChatResponse,
  getCohereErrorMessage,
} from '../services/cohereService';
import {
  ChatContainer,
  Header,
  MenuButton,
  ThemeToggle,
  MainSection,
  Sidebar,
  Overlay,
  CloseButton,
  ModuleButton,
  ChatSection,
  ChatMessages,
  Message,
  Avatar,
  MessageContent,
  InputWrapper,
  InputContainer,
  Input,
  SendButton,
  LoadingDots,
  TypingAnimation,
  BotIcon,
  EmptyStateMessage,
} from './Chatbot.styles';

const MODULE_ICONS = {
  joke: FaLaugh,
  scientific: FaFlask,
  information: FaInfoCircle,
};

const TYPING_SPEED_MS = 30;

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [activeModule, setActiveModule] = useState('joke');
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [typingMessage, setTypingMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const currentTheme = isDarkMode ? themes.dark : themes.light;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleModuleSelect = (module) => {
    setActiveModule(module);
    setIsSidebarOpen(false);
  };

  const typeMessage = async (message) => {
    setIsTyping(true);
    let currentText = '';

    for (let i = 0; i < message.length; i++) {
      currentText += message[i];
      setTypingMessage(currentText);
      await new Promise((resolve) => setTimeout(resolve, TYPING_SPEED_MS));
    }

    setIsTyping(false);
    setTypingMessage('');
    return message;
  };

  const addBotMessage = async (text) => {
    await typeMessage(text);
    setMessages((prev) => [...prev, { text, isUser: false }]);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages((prev) => [...prev, { text: userMessage, isUser: true }]);
    setIsLoading(true);

    try {
      if (isNameQuestion(userMessage)) {
        await addBotMessage(BOT_RESPONSES.NAME_RESPONSE);
        return;
      }

      const prompt = buildModulePrompt(activeModule, userMessage);
      const botResponse = await generateChatResponse(prompt);
      await addBotMessage(botResponse);
    } catch (error) {
      console.error('Cohere API error:', error);
      await addBotMessage(getCohereErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ChatContainer theme={currentTheme}>
      <Header theme={currentTheme}>
        <div className="header-left">
          <MenuButton onClick={toggleSidebar} theme={currentTheme}>
            <FaBars />
          </MenuButton>
          <BotIcon size="28px" theme={currentTheme} />
          <h1>{BOT_NAME}</h1>
        </div>
        <div className="header-right">
          <ThemeToggle onClick={toggleTheme} theme={currentTheme}>
            {isDarkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </ThemeToggle>
        </div>
      </Header>

      <MainSection>
        <Overlay isOpen={isSidebarOpen} onClick={toggleSidebar} />
        <Sidebar theme={currentTheme} isOpen={isSidebarOpen}>
          <CloseButton onClick={toggleSidebar} theme={currentTheme}>
            <FaTimes />
          </CloseButton>
          {MODULES.map(({ id, label }) => {
            const Icon = MODULE_ICONS[id];
            return (
              <ModuleButton
                key={id}
                active={activeModule === id}
                onClick={() => handleModuleSelect(id)}
                theme={currentTheme}
              >
                {Icon && <Icon />} {label}
              </ModuleButton>
            );
          })}
        </Sidebar>

        <ChatSection theme={currentTheme}>
          <ChatMessages theme={currentTheme}>
            {messages.length === 0 ? (
              <EmptyStateMessage theme={currentTheme}>
                <RiMessage2Fill />
                <h3>Welcome to {BOT_NAME}</h3>
                <p>{BOT_RESPONSES.GREETING}</p>
              </EmptyStateMessage>
            ) : (
              <>
                {messages.map((message, index) => (
                  <Message key={index} isUser={message.isUser}>
                    <Avatar isUser={message.isUser} theme={currentTheme}>
                      {message.isUser ? <FaUser /> : <BotIcon size="16px" />}
                    </Avatar>
                    <MessageContent isUser={message.isUser} theme={currentTheme}>
                      {message.text}
                    </MessageContent>
                  </Message>
                ))}
                {isLoading && (
                  <Message>
                    <Avatar theme={currentTheme}>
                      <BotIcon size="16px" />
                    </Avatar>
                    <MessageContent theme={currentTheme}>
                      {isTyping ? (
                        <TypingAnimation theme={currentTheme}>
                          {typingMessage}
                        </TypingAnimation>
                      ) : (
                        <LoadingDots theme={currentTheme}>
                          <span></span>
                          <span></span>
                          <span></span>
                        </LoadingDots>
                      )}
                    </MessageContent>
                  </Message>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </ChatMessages>

          <InputWrapper theme={currentTheme}>
            <InputContainer theme={currentTheme}>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                disabled={isLoading}
                theme={currentTheme}
              />
              <SendButton
                onClick={handleSend}
                disabled={isLoading}
                theme={currentTheme}
                aria-label="Send message"
              >
                <FaArrowUp />
              </SendButton>
            </InputContainer>
          </InputWrapper>
        </ChatSection>
      </MainSection>
    </ChatContainer>
  );
};

export default Chatbot;
