import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function CertificatsInscription() {
    return <CrudPage {...crudConfigs.inscriptions} title="Certificats d'inscription" />;
}
