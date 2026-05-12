import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function ResultatsFinAnnee() {
    return <CrudPage {...crudConfigs.inscriptions} title="Resultats fin d'annee" />;
}
