import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Card, Form, Button, Navbar, Badge } from 'react-bootstrap';

// --- 1. Composant MovieCard (La carte individuelle) ---
const MovieCard = ({ movie }) => (
  <Col md={4} className="mb-4">
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={movie.posterURL} style={{ height: '350px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
          {movie.description}
        </Card.Text>
      </Card.Body>
      <Card.Footer className="bg-white border-0">
        <Badge bg="warning" text="dark">⭐ {movie.rating} / 5</Badge>
      </Card.Footer>
    </Card>
  </Col>
);

// --- 2. Composant Filter (La barre de recherche) ---
const Filter = ({ setFilterTitle, setFilterRating }) => (
  <div className="bg-light p-4 rounded mb-4 shadow-sm">
    <Row>
      <Col md={8}>
        <Form.Control 
          type="text" 
          placeholder="Rechercher un titre..." 
          onChange={(e) => setFilterTitle(e.target.value)}
        />
      </Col>
      <Col md={4}>
        <Form.Select onChange={(e) => setFilterRating(Number(e.target.value))}>
          <option value="0">Note minimale (Toutes)</option>
          {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} + étoiles</option>)}
        </Form.Select>
      </Col>
    </Row>
  </div>
);

// --- 3. Composant Principal App ---
function App() {
  // État initial avec quelques films
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un voleur qui subtilise des secrets par le biais de la technologie de partage de rêves.",
      posterURL: "https://bit.ly/3X8S5Y2",
      rating: 5
    },
    {
      title: "Interstellar",
      description: "Une équipe d'explorateurs voyage au-delà de cette galaxie pour sauver l'humanité.",
      posterURL: "https://bit.ly/40YvSjT",
      rating: 4
    }
  ]);

  // États pour le filtrage
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  // États pour le formulaire d'ajout
  const [newMovie, setNewMovie] = useState({ title: "", description: "", posterURL: "", rating: 1 });

  // LOGIQUE : Filtrage des films "à la volée"
  const filteredMovies = movies.filter(movie => {
    return movie.title.toLowerCase().includes(filterTitle.toLowerCase()) && 
           movie.rating >= filterRating;
  });

  // Fonction pour ajouter un film
  const handleAddMovie = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.posterURL) {
      setMovies([...movies, newMovie]);
      setNewMovie({ title: "", description: "", posterURL: "", rating: 1 }); // Reset
    }
  };

  return (
    <div className="bg-secondary-subtle min-vh-100">
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand href="#">🎬 My Movie Library</Navbar.Brand>
        </Container>
      </Navbar>

      <Container>
        {/* Section Filtrage */}
        <Filter setFilterTitle={setFilterTitle} setFilterRating={setFilterRating} />

        <Row>
          {/* Liste des films filtrés */}
          <Col lg={8}>
            <Row>
              {filteredMovies.length > 0 ? (
                filteredMovies.map((movie, index) => (
                  <MovieCard key={index} movie={movie} />
                ))
              ) : (
                <Col><p className="text-center mt-5">Aucun film ne correspond à votre recherche.</p></Col>
              )}
            </Row>
          </Col>

          {/* Formulaire d'ajout */}
          <Col lg={4}>
            <div className="bg-white p-4 rounded shadow-sm">
              <h4>Ajouter un film</h4>
              <Form onSubmit={handleAddMovie}>
                <Form.Group className="mb-2">
                  <Form.Label>Titre</Form.Label>
                  <Form.Control value={newMovie.title} onChange={(e) => setNewMovie({...newMovie, title: e.target.value})} required />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label>Description</Form.Label>
                  <Form.Control as="textarea" rows={2} value={newMovie.description} onChange={(e) => setNewMovie({...newMovie, description: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label>URL de l'affiche</Form.Label>
                  <Form.Control value={newMovie.posterURL} onChange={(e) => setNewMovie({...newMovie, posterURL: e.target.value})} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Note (1 à 5)</Form.Label>
                  <Form.Control type="number" min="1" max="5" value={newMovie.rating} onChange={(e) => setNewMovie({...newMovie, rating: Number(e.target.value)})} />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">Ajouter</Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;