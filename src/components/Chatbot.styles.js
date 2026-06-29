import styled from 'styled-components';
import { RiRobot2Fill } from 'react-icons/ri';

export const ChatContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
  background: ${(props) => props.theme.background};
  color: ${(props) => props.theme.text};
  overflow: hidden;
  transition: all 0.3s ease;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 2rem;
  background: ${(props) => props.theme.surface};
  border-bottom: 1px solid ${(props) => props.theme.border};

  .header-left {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  h1 {
    font-size: 1.5rem;
    font-weight: 500;
    color: ${(props) => props.theme.primary};
    margin: 0;
    letter-spacing: 0.5px;

    @media (max-width: 768px) {
      font-size: 1.2rem;
    }
  }
`;

export const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${(props) => props.theme.primary};
  cursor: pointer;
  padding: 8px;
  font-size: 1.5rem;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const ThemeToggle = styled.button`
  background: none;
  border: none;
  color: ${(props) => props.theme.primary};
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: ${(props) => props.theme.surfaceAlt};
  }

  svg {
    font-size: 1.2rem;
  }
`;

export const MainSection = styled.div`
  display: grid;
  grid-template-columns: 280px 1fr;
  height: 100%;
  overflow: hidden;
  width: 100%;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const Sidebar = styled.div`
  background: ${(props) => props.theme.surfaceAlt};
  border-right: 1px solid ${(props) => props.theme.border};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 280px;
    z-index: 1000;
    transform: translateX(${(props) => (props.isOpen ? '0' : '-100%')});
    padding-top: 4rem;
  }
`;

export const Overlay = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: ${(props) => (props.isOpen ? 'block' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
`;

export const CloseButton = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    color: ${(props) => props.theme.primary};
    cursor: pointer;
    font-size: 1.5rem;
    padding: 8px;
  }
`;

export const ModuleButton = styled.button`
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  background: ${(props) =>
    props.active ? props.theme.primary : props.theme.surface};
  color: ${(props) => (props.active ? '#FFFFFF' : props.theme.text)};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s ease;
  font-size: 0.95rem;
  font-weight: 500;
  text-align: left;

  &:hover {
    background: ${(props) =>
      props.active ? props.theme.primaryHover : props.theme.border};
  }

  svg {
    font-size: 1.2rem;
  }
`;

export const ChatSection = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: ${(props) => props.theme.background};
`;

export const ChatMessages = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  min-height: calc(100vh - 160px);
  position: relative;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.scrollbar};
    border-radius: 3px;
  }
`;

export const Message = styled.div`
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  ${(props) => (props.isUser ? 'margin-left: auto;' : '')}
  animation: fadeIn 0.3s ease;
  width: ${(props) => (props.isUser ? '600px' : '800px')};
  max-width: 100%;

  @media (max-width: 1400px) {
    width: ${(props) => (props.isUser ? '500px' : '600px')};
  }

  @media (max-width: 1200px) {
    width: ${(props) => (props.isUser ? '400px' : '500px')};
  }

  @media (max-width: 992px) {
    width: ${(props) => (props.isUser ? '350px' : '400px')};
  }

  @media (max-width: 768px) {
    width: auto;
    max-width: 80%;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const Avatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: ${(props) =>
    props.isUser ? props.theme.primary : props.theme.surface};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props.isUser ? '#FFFFFF' : props.theme.primary)};
  order: ${(props) => (props.isUser ? '2' : '1')};
  border: 1px solid ${(props) => props.theme.border};
`;

export const MessageContent = styled.div`
  background: ${(props) =>
    props.isUser ? props.theme.primary : props.theme.surface};
  color: ${(props) => (props.isUser ? '#FFFFFF' : props.theme.text)};
  padding: 1rem 1.25rem;
  border-radius: 8px;
  font-size: 0.95rem;
  line-height: 1.5;
  order: ${(props) => (props.isUser ? '1' : '2')};
  position: relative;
  border: 1px solid ${(props) => props.theme.border};
  width: 100%;
  word-wrap: break-word;
  white-space: pre-wrap;

  &::before {
    content: '';
    position: absolute;
    top: 12px;
    ${(props) => (props.isUser ? 'right: -6px;' : 'left: -6px;')}
    width: 12px;
    height: 12px;
    background: ${(props) =>
      props.isUser ? props.theme.primary : props.theme.surface};
    transform: rotate(45deg);
    border: 1px solid ${(props) => props.theme.border};
    border-top: none;
    border-right: none;
  }
`;

export const InputWrapper = styled.div`
  width: 100%;
  background: ${(props) => props.theme.surface};
  border-top: 1px solid ${(props) => props.theme.border};
  padding-bottom: 1rem;
`;

export const InputContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  width: 100%;
`;

export const Input = styled.input`
  flex: 1;
  padding: 1rem 1.25rem;
  background: ${(props) => props.theme.background};
  border: 2px solid ${(props) => props.theme.border};
  border-radius: 25px;
  color: ${(props) => props.theme.text};
  font-size: 0.95rem;
  transition: all 0.2s ease;
  min-width: 0;
  height: 48px;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.primary};
    box-shadow: 0 0 0 2px ${(props) => props.theme.primary}33;
  }

  &::placeholder {
    color: ${(props) => props.theme.textSecondary};
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

export const SendButton = styled.button`
  width: 48px;
  height: 48px;
  min-width: 48px;
  background: ${(props) => props.theme.primary};
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 8px ${(props) => props.theme.primary}40;

  &:hover {
    background: ${(props) => props.theme.primaryHover};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${(props) => props.theme.primary}60;
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  svg {
    font-size: 1.2rem;
    transition: transform 0.3s ease;
  }

  &:hover svg {
    transform: translateY(-2px);
  }

  &:active svg {
    transform: translateY(0);
  }

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      circle,
      ${(props) => props.theme.primary}20 0%,
      transparent 70%
    );
    transform: translate(-50%, -50%) scale(0);
    transition: transform 0.3s ease;
  }

  &:hover::after {
    transform: translate(-50%, -50%) scale(2);
  }
`;

export const LoadingDots = styled.div`
  display: flex;
  gap: 4px;
  padding: 8px;

  span {
    width: 6px;
    height: 6px;
    background: ${(props) => props.theme.textSecondary};
    border-radius: 50%;
    animation: bounce 0.5s infinite alternate;

    &:nth-child(2) {
      animation-delay: 0.2s;
    }
    &:nth-child(3) {
      animation-delay: 0.4s;
    }
  }

  @keyframes bounce {
    to {
      transform: translateY(-4px);
    }
  }
`;

export const TypingAnimation = styled.div`
  display: inline-block;
  position: relative;
  width: 100%;
  min-height: 1.5em;

  &::after {
    content: '|';
    position: absolute;
    right: -2px;
    animation: blink 1s infinite;
  }

  @keyframes blink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0;
    }
  }
`;

export const BotIcon = styled(RiRobot2Fill)`
  font-size: ${(props) => props.size || '24px'};
  color: ${(props) => props.color || props.theme.primary};
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
`;

export const EmptyStateMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
  color: ${(props) => props.theme.textSecondary};
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  max-width: 600px;

  svg {
    font-size: 3rem;
    color: ${(props) => props.theme.primary};
    opacity: 0.5;
  }

  h3 {
    font-size: 1.2rem;
    font-weight: 500;
    margin: 0;
  }

  p {
    font-size: 0.95rem;
    max-width: 400px;
    margin: 0 auto;
  }
`;
