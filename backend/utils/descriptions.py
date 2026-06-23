DESCRIPTIONS = {
    "Non Demented": (
        "Non-demented refers to individuals who do not exhibit significant cognitive decline "
        "or memory impairment severe enough to interfere with daily life. These individuals "
        "may still experience normal age-related cognitive changes but remain functionally "
        "independent. Understanding this group is crucial in Alzheimer's research and detection, "
        "as it helps differentiate between normal aging and early stages of dementia."
    ),
    "Verymild Demented": (
        "The Very Mild Demented (VMD) stage is an early phase of Alzheimer's disease and is "
        "often considered as part of Mild Cognitive Impairment (MCI). This stage is characterized "
        "by subtle symptoms that are usually difficult to detect but can interfere slightly with "
        "everyday activities. Common signs include memory problems, cognitive challenges, "
        "behavioral changes, and impact on daily life."
    ),
    "Mild Demented": (
        "Mild Demented, also referred to as Mild Dementia due to Alzheimer's Disease, is an early "
        "stage of dementia where individuals begin to experience noticeable cognitive impairments "
        "that affect their daily lives. This stage is crucial as it often marks the progression "
        "from normal aging-related memory lapses to more significant challenges including memory "
        "problems, cognitive challenges, language difficulties, mood changes, and loss of orientation."
    ),
    "Moderate Demented": (
        "Moderate dementia refers to a middle stage of cognitive decline, typically seen in "
        "conditions like Alzheimer's disease. In this stage, individuals experience significant "
        "memory loss and difficulties in performing everyday tasks, but they may still be able to "
        "engage in some level of independent living with assistance. Symptoms include memory "
        "problems, cognitive challenges, behavioral changes, challenges with daily activities, "
        "and increased dependence on caregivers."
    )
}


def get_description(prediction):
    return DESCRIPTIONS.get(prediction, "")
