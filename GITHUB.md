# Credits and publishing

The application code in this package is based on the supplied MedAI archive. The Windows launcher, clean-start packaging and GitHub preparation were added for this edition. The supplied archive did not identify a top-level application license or establish the ownership or publication history of every source file. Before making the repository public, confirm you have permission to publish the application source and add a license only if you have the rights to grant it. Describe your own contributions accurately in the repository and in applications.

The pretrained models are upstream work. Preserve their citations, model cards and license notices. The YOLOv7 fracture materials are identified as GPL-3.0 in the supplied archive. See [model sources and licensing](docs/AI_MODELS.md) and [research input credits](docs/RESEARCH_INPUTS.md).

To prepare the repository locally, extract the GitHub source ZIP, open Command Prompt inside the MedAI folder and run:

```bat
git init -b main
git add .
git status --short
git commit -m "Prepare MedAI Windows research demo"
```

After checking rights and reviewing the staged files, create an empty GitHub repository in your account. Replace `YOUR-NAME` and `YOUR-REPOSITORY` in the following commands:

```bat
git remote add origin https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
git push -u origin main
```

The source package omits the pretrained binaries, the input studies, the original database and the original case evidence. Keep local data and model binaries out of Git. The prebuilt UI is included so reviewers can start the app from the source package.

