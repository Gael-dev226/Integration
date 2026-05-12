import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function NouveauxEtudiants() {
    return <CrudPage {...crudConfigs.etudiants} title="Nouveaux etudiants" />;
}
