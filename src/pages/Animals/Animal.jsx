import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Card,
  Form,
  InputGroup,
  Spinner,
  Table,
} from 'react-bootstrap';

import { useAuth } from '../../context/AuthContext';

import {
  createAnimalApi,
  getAnimalsApi,
  updateAnimalApi,
  updateAnimalStatusApi,
} from '../../api/animals.api';

import AnimalForm from './AnimalForm';
import {
  AnimalCard,
  AnimatedCounter,
  EmptyState,
  PageHeader,
  SummaryCard,
} from '../../components/ui';
import './animal-phase9.css';

export default function Animals() {
  const { user } = useAuth();

  const [animals, setAnimals] = useState([]);
  const [search, setSearch] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const canManage =
    user?.role === 'ADMIN' ||
    user?.role === 'MANAGER';

  const loadAnimals = async () => {
    try {
      setLoading(true);
      setError('');

      const result = await getAnimalsApi();

      if (Array.isArray(result)) {
        setAnimals(result);
      } else if (Array.isArray(result?.animals)) {
        setAnimals(result.animals);
      } else {
        setAnimals([]);
      }
    } catch (err) {
      console.error(err);

      setError(
        err?.response?.data?.message ||
          'Failed to load animals.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnimals();
  }, []);

  const filteredAnimals = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) {
      return animals;
    }

    return animals.filter((animal) => {
      return (
        animal.tagNumber?.toLowerCase().includes(value) ||
        animal.name?.toLowerCase().includes(value) ||
        animal.breed?.toLowerCase().includes(value) ||
        animal.gender?.toLowerCase().includes(value) ||
        animal.status?.toLowerCase().includes(value)
      );
    });
  }, [animals, search]);

  const handleAdd = () => {
    setSelectedAnimal(null);
    setShowForm(true);
  };

  const handleEdit = (animal) => {
    setSelectedAnimal(animal);
    setShowForm(true);
  };

  const handleSubmit = async (data) => {
    try {
      setSaving(true);
      setError('');

      if (selectedAnimal) {
        await updateAnimalApi(selectedAnimal._id, data);
      } else {
        await createAnimalApi(data);
      }

      setShowForm(false);
      setSelectedAnimal(null);

      await loadAnimals();
    } catch (err) {
      console.error(err);

      setError(
        err?.response?.data?.message ||
          'Failed to save animal.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (animal, status) => {
    const action =
      status === 'ACTIVE'
        ? 'activate'
        : status === 'SOLD'
          ? 'mark as sold'
          : 'mark as dead';

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${animal.tagNumber}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setError('');

      await updateAnimalStatusApi(
        animal._id,
        status
      );

      await loadAnimals();
    } catch (err) {
      console.error(err);

      setError(
        err?.response?.data?.message ||
          'Failed to update animal status.'
      );
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'ACTIVE':
        return 'success';

      case 'SOLD':
        return 'secondary';

      case 'DEAD':
        return 'danger';

      default:
        return 'dark';
    }
  };

  const activeCount = animals.filter((animal) => animal.status === 'ACTIVE').length;
  const inactiveCount = animals.length - activeCount;

  return (
    <div className="animal-phase9 ed-page">

      <PageHeader
        kicker="Animals"
        title="पशु प्रबंधन / Animals"
        subtitle="अपने पशुओं का रिकॉर्ड और स्थिति आसानी से संभालें। / Manage animals and their status."
        actions={
          canManage ? (
            <Button className="animal-add-btn" onClick={handleAdd}>
              ＋ पशु जोड़ें / Add Animal
            </Button>
          ) : null
        }
      />

      {error && (
        <Alert
          variant="danger"
          dismissible
          onClose={() => setError('')}
        >
          {Array.isArray(error)
            ? error.join(', ')
            : error}
        </Alert>
      )}

      <Card className="ed-search-panel">
        <Card.Body>
          <InputGroup>
            <InputGroup.Text>🔍</InputGroup.Text>
            <Form.Control
              placeholder="टैग, नाम, नस्ल या स्थिति खोजें / Search animals..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </InputGroup>
        </Card.Body>
      </Card>

      <section className="ed-kpi-grid ed-kpi-grid--3" aria-label="Animal summary">
        <SummaryCard
          tone="mint"
          icon="🐄"
          label="कुल पशु / Total"
          value={<AnimatedCounter value={animals.length} />}
          note="Herd size on this farm"
        />
        <SummaryCard
          tone="sky"
          icon="✓"
          label="सक्रिय / Active"
          value={<AnimatedCounter value={activeCount} />}
          note="Currently in production"
        />
        <SummaryCard
          tone="peach"
          icon="○"
          label="निष्क्रिय / Inactive"
          value={<AnimatedCounter value={inactiveCount} />}
          note="Sold, dry, or inactive"
        />
      </section>

      {/* Table */}
      <Card className="border-0 shadow-sm">
        <Card.Body className="p-0">

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" />
              <div className="text-muted mt-2">
                पशुओं का रिकॉर्ड लोड हो रहा है… / Loading animals...
              </div>
            </div>
          ) : filteredAnimals.length === 0 ? (
            <div className="p-3 p-md-4">
              <EmptyState
                icon="🐄"
                title={
                  search
                    ? 'कोई पशु नहीं मिला / No animals found'
                    : 'अभी कोई पशु दर्ज नहीं है / No animals yet'
                }
                description={
                  search
                    ? 'Try another tag, name, breed, or status — or clear the search to see the full herd.'
                    : 'Add your first animal to start tracking tags, status, and milk-ready stock. Your summary cards above update from live API data.'
                }
                action={
                  canManage ? (
                    <Button className="animal-add-btn" onClick={handleAdd}>
                      ＋ पशु जोड़ें / Add Animal
                    </Button>
                  ) : null
                }
              />
            </div>
          ) : (
            <>
            <div className="ed-entity-grid mb-4">
              {filteredAnimals.map((animal) => (
                <AnimalCard
                  key={`card-${animal._id}`}
                  name={animal.name}
                  tagNumber={animal.tagNumber}
                  gender={animal.gender}
                  status={animal.status}
                  note={animal.breed || undefined}
                  actions={
                    canManage ? (
                      <>
                        <Button size="sm" variant="outline-primary" onClick={() => handleEdit(animal)}>
                          Edit
                        </Button>
                        {animal.status !== 'ACTIVE' && (
                          <Button size="sm" variant="outline-success" onClick={() => handleStatusChange(animal, 'ACTIVE')}>
                            Activate
                          </Button>
                        )}
                        {animal.status === 'ACTIVE' && (
                          <Button size="sm" variant="outline-secondary" onClick={() => handleStatusChange(animal, 'SOLD')}>
                            Sold
                          </Button>
                        )}
                      </>
                    ) : null
                  }
                />
              ))}
            </div>
            <div className="table-responsive">

              <Table
                hover
                responsive
                className="mb-0 align-middle"
              >
                <thead className="table-light">
                  <tr>
                    <th>टैग / Tag</th>
                    <th>नाम / Name</th>
                    <th>नस्ल / Breed</th>
                    <th>लिंग / Gender</th>
                    <th>जन्म तारीख / DOB</th>
                    <th>खरीद मूल्य / Price</th>
                    <th>स्थिति / Status</th>

                    {canManage && (
                      <th className="text-end">
                        कार्य / Actions
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {filteredAnimals.map((animal) => (
                    <tr key={animal._id}>

                      <td>
                        <strong>
                          {animal.tagNumber}
                        </strong>
                      </td>

                      <td>
                        {animal.name || '-'}
                      </td>

                      <td>
                        {animal.breed || '-'}
                      </td>

                      <td>
                        {animal.gender || '-'}
                      </td>

                      <td>
                        {animal.dateOfBirth
                          ? new Date(
                              animal.dateOfBirth
                            ).toLocaleDateString(
                              'en-IN'
                            )
                          : '-'}
                      </td>

                      <td>
                        {animal.purchasePrice !==
                        undefined
                          ? `₹${Number(
                              animal.purchasePrice
                            ).toLocaleString('en-IN')}`
                          : '-'}
                      </td>

                      <td>
                        <Badge
                          bg={getStatusVariant(
                            animal.status
                          )}
                        >
                          {animal.status}
                        </Badge>
                      </td>

                      {canManage && (
                        <td>
                          <div className="d-flex justify-content-end gap-2">

                            <Button
                              size="sm"
                              variant="outline-primary"
                              onClick={() =>
                                handleEdit(animal)
                              }
                            >
                              Edit
                            </Button>

                            {animal.status !==
                              'ACTIVE' && (
                              <Button
                                size="sm"
                                variant="outline-success"
                                onClick={() =>
                                  handleStatusChange(
                                    animal,
                                    'ACTIVE'
                                  )
                                }
                              >
                                Activate
                              </Button>
                            )}

                            {animal.status ===
                              'ACTIVE' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline-secondary"
                                  onClick={() =>
                                    handleStatusChange(
                                      animal,
                                      'SOLD'
                                    )
                                  }
                                >
                                  Sold
                                </Button>

                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() =>
                                    handleStatusChange(
                                      animal,
                                      'DEAD'
                                    )
                                  }
                                >
                                  Dead
                                </Button>
                              </>
                            )}

                          </div>
                        </td>
                      )}

                    </tr>
                  ))}
                </tbody>
              </Table>

            </div>
            </>
          )}

        </Card.Body>
      </Card>

      {/* Add/Edit Modal */}
      <AnimalForm
        show={showForm}
        onHide={() => {
          setShowForm(false);
          setSelectedAnimal(null);
        }}
        onSubmit={handleSubmit}
        animal={selectedAnimal}
        loading={saving}
      />

    </div>
  );
}