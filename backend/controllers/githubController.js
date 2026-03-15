const axios = require('axios');

const analyzeGitHub = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a GitHub username',
      });
    }

    const headers = {};
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = 'token ' + process.env.GITHUB_TOKEN;
    }

    // Fetch user profile
    const userRes = await axios.get(
      'https://api.github.com/users/' + username,
      { headers }
    );
    const userData = userRes.data;

    // Fetch repositories
    const reposRes = await axios.get(
      'https://api.github.com/users/' + username + '/repos?per_page=100&sort=updated',
      { headers }
    );
    const repos = reposRes.data;

    // Calculate stats
    const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);
    const languages = {};

    repos.forEach((repo) => {
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    });

    const topLanguages = Object.entries(languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang, count]) => ({ language: lang, count }));

    const pinnedRepos = repos
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        url: r.html_url,
      }));

    // Score calculation
    let score = 0;

    // Repos score (max 25)
    if (repos.length >= 20) score += 25;
    else if (repos.length >= 10) score += 18;
    else if (repos.length >= 5) score += 12;
    else score += repos.length * 2;

    // Stars score (max 20)
    if (totalStars >= 50) score += 20;
    else if (totalStars >= 20) score += 14;
    else if (totalStars >= 5) score += 8;
    else score += totalStars;

    // Followers score (max 15)
    if (userData.followers >= 100) score += 15;
    else if (userData.followers >= 20) score += 10;
    else if (userData.followers >= 5) score += 6;
    else score += userData.followers * 0.5;

    // Bio score (max 10)
    if (userData.bio) score += 10;

    // Languages diversity (max 15)
    const langCount = Object.keys(languages).length;
    if (langCount >= 5) score += 15;
    else if (langCount >= 3) score += 10;
    else score += langCount * 3;

    // Profile completeness (max 15)
    if (userData.blog) score += 5;
    if (userData.location) score += 5;
    if (userData.company) score += 5;

    score = Math.min(Math.round(score), 100);

    res.status(200).json({
      success: true,
      data: {
        profile: {
          username: userData.login,
          name: userData.name,
          bio: userData.bio,
          avatar: userData.avatar_url,
          followers: userData.followers,
          following: userData.following,
          publicRepos: userData.public_repos,
          location: userData.location,
          blog: userData.blog,
          profileUrl: userData.html_url,
        },
        stats: {
          totalRepos: repos.length,
          totalStars,
          totalForks,
          topLanguages,
        },
        topRepos: pinnedRepos,
        score,
      },
    });
  } catch (error) {
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: 'GitHub user not found. Please check the username.',
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { analyzeGitHub };