import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function Parcours() {
    return <CrudPage {...crudConfigs.parcours} />;
}
