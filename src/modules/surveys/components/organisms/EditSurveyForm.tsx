import EditForm from "../molecules/EditForm";
import EditHeader from "../molecules/EditHeader";

interface Prop{
    surveyId:string;
}

export default function EditSurveyForm({surveyId}:Prop){
    return(
        <div className="flex flex-col gap-6">
            <EditHeader/>
            <EditForm surveyId={surveyId}/>
        </div>
    );
}