import CBEsWeight from "./cbes_weight.model"

export default class CBEsTopic {
    id = 0
    topicEn = ""
    topicTh = ""
    acronym = ""
    // created_by = 0
    // updated_by = 0
    // create_by = new Date()
    // update_by = new Date()
    // is_delete = false
    // is_last_delete = false
    cbesWeights: CBEsWeight[] = []
}