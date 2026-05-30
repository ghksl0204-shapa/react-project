import styled from "styled-components";

export const PhotoWrap = styled.div`
  width: 100%;
  max-width: 1200px;
  min-height: 800px;
  margin: 30px auto;
  padding: 24px;
  border-radius: 24px;
  background-color: #18181b;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
`;

export const PhotoTitle = styled.h1`
  font-size: 48px;
  font-weight: 800;
  color: #fafafa;
  text-align: center;
  letter-spacing: -1px;
  margin: 48px 0 32px;
`;

export const PhotoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 12px;
`;

export const PhotoCard = styled.div`
  background-color: #27272a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  overflow: hidden;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    cursor: pointer;
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.5);
  }
`;

export const PhotoImg = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
`;

export const PhotoInfo = styled.div`
  padding: 14px 16px 18px;
`;

export const PhotoPlace = styled.h3`
  font-size: 17px;
  font-weight: 700;
  color: #fafafa;
  margin: 0 0 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PhotoMetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #a1a1aa;
  margin-bottom: 5px;
`;

export const PhotoMoreButton = styled.div`
  width: 160px;
  height: 44px;
  line-height: 44px;
  text-align: center;
  margin: 40px auto 0;
  border-radius: 22px;
  background-color: #fafafa;
  color: #18181b;
  font-weight: 700;
  font-size: 16px;
  transition: all 0.2s ease;

  &:hover {
    cursor: pointer;
    background-color: transparent;
    color: #fafafa;
    box-shadow: 0 0 0 2px #fafafa inset;
  }
`;
