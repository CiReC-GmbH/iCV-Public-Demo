<?php


use App\Models\CvContentBullet;
use App\Models\CvContentCareerStage;
use App\Models\CvContentFreeText;
use App\Models\CvContentKnowledge;
use App\Models\CvContentPersonalData;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Handles the display of the index page.
 *
 * This method retrieves and processes data related to a CV user,
 * such as personal data, free text content, knowledge, bullets,
 * and career stages. If a user hash is provided, it attempts
 * to find the corresponding user. If no user is found or the hash
 * is absent, it defaults to a specific user with ID 1.
 *
 * The processed data is passed to the Inertia render method with the
 * specified page title and data, which serves the index view.
 *
 * @param string|null $user_hash Optional hash used to identify a CV user.
 * @return Response Redirects to home if no CV user is found or renders the index view.
 */
class IndexController extends \App\Http\Controllers\Controller
{
    /**
     * Displays the CV information for a user.
     *
     * If a user hash is provided, attempts to find the associated user.
     * If no matching user is found, redirects to the home page.
     * If no user hash is provided or no matching user is found, defaults to the user with ID `1`.
     *
     * Retrieves various CV-related data such as personal data, free text content, knowledge,
     * bullet points, and career stages for the fetched user.
     *
     * Passes the data to an Inertia view for rendering.
     *
     * @param string|null $user_hash The hash of the user, if provided.
     * @return RedirectResponse|Response Redirects to the home page
     * if no user is found, otherwise renders the CV view.
     */
    public function show(?string $user_hash = null): RedirectResponse|Response
    {
        // Retrieve the CV user based on the provided hash or default to the user with ID 1.
        $cvUser = null;

        if ($user_hash) {
            $cvUser = User::whereHas('user_hash', function ($query) use ($user_hash) {
                $query->where('hash', $user_hash);
            })->first();

            if (!$cvUser) {
                return \App\Http\Controllers\redirect('/');
            }
        }

        if (!$cvUser) {
            $cvUser = User::query()->where('id', 1)->first();
        }

        // Retrieve and process CV-related data for the user.
        $personalData    = CvContentPersonalData::query()
            ->where('user_id', $cvUser->id)
            ->orderBy('sequence')
            ->get();
        $freeTextByType  = CvContentFreeText::query()
            ->where('user_id', $cvUser->id)
            ->get()
            ->groupBy('type')
            ->mapWithKeys(fn($group, $type) => [$type => $group->first()]);
        $knowledgeByType = CvContentKnowledge::query()
            ->where('user_id', $cvUser->id)
            ->orderBy('sequence')
            ->get()
            ->groupBy('type');
        $bulletsByType   = CvContentBullet::query()
            ->where('user_id', $cvUser->id)
            ->orderBy('sequence')
            ->get()
            ->groupBy('type');
        $careerStages    = CvContentCareerStage::query()
            ->where('user_id', $cvUser->id)
            ->with('bullets')
            ->orderBy('sequence')
            ->get();

        // Render the CV view with the processed data.
        return Inertia::render('index/index', [
            'pageTitle'       => "iCV",
            'cvUser'          => $cvUser,
            'personalData'    => $personalData,
            'freeTextByType'  => $freeTextByType,
            'knowledgeByType' => $knowledgeByType,
            'bulletsByType'   => $bulletsByType,
            'careerStages'    => $careerStages,
        ]);
    }
}
