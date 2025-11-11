"use client";

import { useState, useEffect } from "react";
import styled from "styled-components";

export default function AnimesPage() {
  const [animes, setAnimes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/animes")
      .then((res) => res.json())
      .then((data) => setAnimes(data))
      .catch((err) => console.error("Erro ao consultar API", err));
  }, []);

  return (
    <Container>
      <Card>
        <Title>📺 Meus Animes</Title>

        {animes.length === 0 ? (
          <EmptyMessage>Nenhum anime encontrado 😅</EmptyMessage>
        ) : (
          <List>
            {animes.map((p) => (
              <ListItem key={p.id}>
                <AnimeName>{p.nome}</AnimeName>
                <GenreBadge>{p.genero}</GenreBadge>
              </ListItem>
            ))}
          </List>
        )}
      </Card>
    </Container>
  );
}

/* =============================
        STYLED COMPONENTS
============================= */

const Container = styled.div`
  min-height: 100vh;
  background-color: #f3f4f6;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem;
`;

const Card = styled.div`
  background: #ffffff;
  width: 100%;
  max-width: 700px;
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  color: #4f46e5;
  margin-bottom: 2rem;
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: #6b7280;
  font-size: 1rem;
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  transition: background 0.2s, transform 0.1s ease-in-out;

  &:hover {
    background: #eef2ff;
    transform: scale(1.02);
  }
`;

const AnimeName = styled.span`
  font-weight: 600;
  color: #1f2937;
`;

const GenreBadge = styled.span`
  background: #e0e7ff;
  color: #4338ca;
  font-size: 0.875rem;
  padding: 0.4rem 0.8rem;
  border-radius: 9999px;
`;

