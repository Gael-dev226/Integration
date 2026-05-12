import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function ListeEtudiants() {
    return <CrudPage {...crudConfigs.etudiants} />;
}
